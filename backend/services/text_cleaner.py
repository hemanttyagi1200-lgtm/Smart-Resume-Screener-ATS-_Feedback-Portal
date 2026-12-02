
import re


def clean_text(text):

    # Convert text to lowercase
    text = text.lower()

    # Remove extra spaces and newlines
    text = re.sub(r'\s+', ' ', text)

    # Remove unnecessary special characters
    text = re.sub(r'[^a-zA-Z0-9\s.+#]', '', text)

    # Remove spaces from beginning and end
    text = text.strip()

    return text
