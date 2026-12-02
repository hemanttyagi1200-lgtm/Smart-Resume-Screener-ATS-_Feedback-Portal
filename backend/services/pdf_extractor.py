
import os
import fitz


def extract_text_from_pdf(pdf_path):

    # Check whether file exists
    if not os.path.exists(pdf_path):
        raise FileNotFoundError("Resume PDF file not found.")

    # Check whether file is empty
    if os.path.getsize(pdf_path) == 0:
        raise ValueError("Resume PDF file is empty.")

    # Open PDF
    document = fitz.open(pdf_path)

    # Extract text
    text = ""

    for page in document:
        text += page.get_text()

    # Close PDF
    document.close()

    # Check extracted text
    if not text.strip():
        raise ValueError("No readable text found in the PDF.")

    return text
