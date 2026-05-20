"""
Voice to Krutidev - Flask Backend
Handles ONLY file downloads (TXT, DOCX).
All speech recognition happens in the browser via Web Speech API.
"""

import io
import os
from flask import Flask, render_template, request, jsonify, send_file
from docx import Document
from docx.shared import Pt

app = Flask(__name__)
app.config['MAX_CONTENT_LENGTH'] = 2 * 1024 * 1024  # 2MB max (text only)


@app.route('/')
def index():
    """Serve the main application page."""
    return render_template('index.html')


@app.route('/download/txt', methods=['POST'])
def download_txt():
    """
    Download Krutidev text as a plain TXT file.
    Expects JSON: { "text": "...", "filename": "optional" }
    """
    try:
        data = request.get_json()
        if not data or 'text' not in data:
            return jsonify({'error': 'No text provided'}), 400

        text = data.get('text', '').strip()
        if not text:
            return jsonify({'error': 'Text is empty'}), 400

        filename = data.get('filename', 'krutidev') or 'krutidev'
        # Sanitize filename
        filename = ''.join(c for c in filename if c.isalnum() or c in ('_', '-'))[:50] or 'krutidev'

        text_bytes = text.encode('utf-8')
        buf = io.BytesIO(text_bytes)
        buf.seek(0)

        return send_file(
            buf,
            mimetype='text/plain; charset=utf-8',
            as_attachment=True,
            download_name=f'{filename}.txt'
        )

    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/download/docx', methods=['POST'])
def download_docx():
    """
    Download Krutidev text as a formatted DOCX file.
    Expects JSON: { "text": "...", "filename": "optional" }
    """
    try:
        data = request.get_json()
        if not data or 'text' not in data:
            return jsonify({'error': 'No text provided'}), 400

        text = data.get('text', '').strip()
        if not text:
            return jsonify({'error': 'Text is empty'}), 400

        filename = data.get('filename', 'krutidev') or 'krutidev'
        filename = ''.join(c for c in filename if c.isalnum() or c in ('_', '-'))[:50] or 'krutidev'

        # Build Word document
        doc = Document()

        # Document properties
        section = doc.sections[0]
        section.page_width  = 12240 * 1  # A4-ish
        section.page_height = 15840 * 1

        # Title paragraph
        title = doc.add_heading('Krutidev Transcription', level=1)
        title.alignment = 1  # Center

        doc.add_paragraph()  # spacer

        # Main text paragraph — Kruti Dev 010 font
        para = doc.add_paragraph()
        run = para.add_run(text)
        run.font.name = 'Kruti Dev 010'
        run.font.size = Pt(14)

        buf = io.BytesIO()
        doc.save(buf)
        buf.seek(0)

        return send_file(
            buf,
            mimetype='application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            as_attachment=True,
            download_name=f'{filename}.docx'
        )

    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/health')
def health():
    """Health check endpoint for Render."""
    return jsonify({'status': 'ok', 'service': 'voice-krutidev'})


if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    debug = os.environ.get('FLASK_DEBUG', 'false').lower() == 'true'
    app.run(host='0.0.0.0', port=port, debug=debug)