#!/usr/bin/env swift
import Foundation
import PDFKit

// Reconstruct the PDF's embedded text using glyph positions. The PDFKit text
// stream inserts spaces between some Arabic glyph runs; page geometry lets us
// suppress those artifacts and restore visible word gaps. This output remains
// a draft until each page is checked against its rasterized source image.

guard CommandLine.arguments.count >= 3 else {
    fputs("Usage: swift scripts/reconstruct_workbook.swift INPUT.pdf OUTPUT.txt\n", stderr)
    exit(2)
}
let inputURL = URL(fileURLWithPath: CommandLine.arguments[1])
let outputURL = URL(fileURLWithPath: CommandLine.arguments[2])
guard let document = PDFDocument(url: inputURL) else {
    fputs("Could not open PDF: \(inputURL.path)\n", stderr)
    exit(1)
}

let nonspacingScalars = CharacterSet.nonBaseCharacters
let wordGapThreshold: CGFloat = 1.8

func containsArabic(_ value: String) -> Bool {
    value.unicodeScalars.contains { scalar in
        (0x0600...0x06FF).contains(scalar.value) ||
        (0x0750...0x077F).contains(scalar.value) ||
        (0x08A0...0x08FF).contains(scalar.value) ||
        (0xFB50...0xFDFF).contains(scalar.value) ||
        (0xFE70...0xFEFF).contains(scalar.value)
    }
}
func isNonspacing(_ value: String) -> Bool {
    value.unicodeScalars.allSatisfy { nonspacingScalars.contains($0) }
}

func contentStream(_ value: String) -> String {
    String(value.unicodeScalars.filter { !CharacterSet.whitespacesAndNewlines.contains($0) })
}

func reconstructLine(_ line: [(String, CGRect)]) -> String {
    guard !line.isEmpty else { return "" }
    let lineText = line.map(\.0).joined()
    guard containsArabic(lineText) else { return lineText }

    var output = ""
    var previousBaseBox: CGRect?
    var pendingSpace = false

    for (character, box) in line {
        if character == " " || character == "\t" {
            // The PDF text layer's spaces are unreliable for Arabic. Infer
            // boundaries from the following glyph's position instead.
            continue
        }
        if character == "\r" { continue }

        let isMark = isNonspacing(character)
        if !isMark, let previousBaseBox {
            let visualGap = previousBaseBox.minX - box.maxX
            if visualGap >= wordGapThreshold { pendingSpace = true }
        }
        if pendingSpace, !output.isEmpty, !output.hasSuffix(" ") {
            output.append(" ")
        }
        pendingSpace = false
        output.append(character)
        if !isMark { previousBaseBox = box }
    }
    return output.trimmingCharacters(in: .whitespacesAndNewlines)
}

var output = """
Source: First Steps to Understanding — Nahw Workbook, First Edition (2026)
Reconstruction: PDFKit text plus glyph geometry. DRAFT ONLY; compare every line to the matching PDF page image before approval.
Integrity: every non-whitespace Unicode scalar is checked per page against the source and must match in the same order.

"""
var preservedArabicMarkCount = 0
for pageIndex in 0..<document.pageCount {
    guard let page = document.page(at: pageIndex), let pageString = page.string else { continue }
    let ns = pageString as NSString
    preservedArabicMarkCount += pageString.unicodeScalars.filter {
        (0x064B...0x065F).contains($0.value) || $0.value == 0x0670
    }.count
    var lineCharacters: [(String, CGRect)] = []
    var reconstructedLines: [String] = []

    func flushLine() {
        let result = reconstructLine(lineCharacters)
        if !result.isEmpty { reconstructedLines.append(result) }
        lineCharacters.removeAll(keepingCapacity: true)
    }

    var index = 0
    while index < ns.length {
        let firstUnit = ns.character(at: index)
        var units = [firstUnit]
        // Preserve non-BMP characters as a valid UTF-16 pair. Arabic letters
        // and vowel marks in this workbook are BMP characters, but the PDF
        // also contains general-purpose punctuation and symbols.
        if firstUnit >= 0xD800 && firstUnit <= 0xDBFF,
           index + 1 < ns.length {
            let secondUnit = ns.character(at: index + 1)
            if secondUnit >= 0xDC00 && secondUnit <= 0xDFFF {
                units.append(secondUnit)
            }
        }
        let value = String(utf16CodeUnits: units, count: units.count)
        if value == "\n" || value == "\r" {
            flushLine()
            index += units.count
            continue
        }
        let selection = page.selection(for: NSRange(location: index, length: units.count))
        let box = selection?.bounds(for: page) ?? .zero
        lineCharacters.append((value, box))
        index += units.count
    }
    flushLine()

    output += "===== PDF PAGE \(pageIndex + 1) =====\n\n"
    let reconstructedPage = reconstructedLines.joined(separator: "\n")
    guard contentStream(pageString) == contentStream(reconstructedPage) else {
        fputs("Character preservation check failed on PDF page \(pageIndex + 1).\n", stderr)
        exit(1)
    }
    output += reconstructedPage
    output += "\n\n"
}
try output.write(to: outputURL, atomically: true, encoding: .utf8)
print("Wrote geometry-reconstructed draft: \(outputURL.path)")
print("PDF pages: \(document.pageCount); all non-whitespace Unicode characters preserved in order.")
print("Arabic harakat marks preserved: \(preservedArabicMarkCount).")
print("Arabic wording and marks are still a review draft; verify word boundaries, page layout, full vowelization, and translations against the PDF.")
