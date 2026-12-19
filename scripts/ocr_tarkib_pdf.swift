#!/usr/bin/env swift
import Foundation
import AppKit
import PDFKit
import Vision

guard CommandLine.arguments.count >= 2 else {
    fputs("Usage: swift scripts/ocr_tarkib_pdf.swift INPUT.pdf [SCALE]\n", stderr)
    exit(2)
}

let url = URL(fileURLWithPath: CommandLine.arguments[1])
let scale = CommandLine.arguments.count >= 3 ? Double(CommandLine.arguments[2]) ?? 2.5 : 2.5
let requestedPage = CommandLine.arguments.count >= 4 ? Int(CommandLine.arguments[3]) : nil
guard let document = PDFDocument(url: url) else {
    fputs("Could not open PDF: \(url.path)\n", stderr)
    exit(1)
}

let pageNumbers = requestedPage.map { [$0] } ?? Array(1...document.pageCount)
for pageNumber in pageNumbers {
    guard let page = document.page(at: pageNumber - 1) else { continue }
    let bounds = page.bounds(for: .cropBox)
    let image = page.thumbnail(
        of: CGSize(width: bounds.width * scale, height: bounds.height * scale),
        for: .cropBox
    )
    guard let cgImage = image.cgImage(forProposedRect: nil, context: nil, hints: nil) else { continue }

    let request = VNRecognizeTextRequest()
    request.recognitionLevel = .accurate
    request.recognitionLanguages = ["ar-SA", "en-US"]
    request.usesLanguageCorrection = false
    try VNImageRequestHandler(cgImage: cgImage).perform([request])

    let observations = (request.results ?? []).sorted { lhs, rhs in
        let yDifference = lhs.boundingBox.midY - rhs.boundingBox.midY
        if abs(yDifference) > 0.012 { return yDifference > 0 }
        return lhs.boundingBox.midX > rhs.boundingBox.midX
    }
    print("===== PDF PAGE \(pageNumber) =====")
    for observation in observations {
        guard let candidate = observation.topCandidates(1).first else { continue }
        let box = observation.boundingBox
        print(String(format: "[%.3f,%.3f,%.3f,%.3f] %.2f %@", box.minX, box.minY, box.width, box.height, candidate.confidence, candidate.string))
    }
    print("")
}
