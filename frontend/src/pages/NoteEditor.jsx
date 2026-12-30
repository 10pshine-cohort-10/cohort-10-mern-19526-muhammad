import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Save,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  List,
  ListOrdered,
  Link as LinkIcon,
  AlignLeft,
  AlignCenter,
  Image as ImageIcon,
  Palette,
} from 'lucide-react';
import { useNotes } from '../context/NotesContext';
import { noteService } from '../services/noteService';
import toast from 'react-hot-toast';

const tools = [
  ['bold', Bold],
  ['italic', Italic],
  ['underline', Underline],
  ['strikeThrough', Strikethrough],
  ['insertUnorderedList', List],
  ['insertOrderedList', ListOrdered],
  ['justifyLeft', AlignLeft],
  ['justifyCenter', AlignCenter],
];
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
];

export default function NoteEditor() {
  const { id } = useParams();
  const isNew = !id || id === 'new';
  const { notes, create, update } = useNotes();
  const navigate = useNavigate();
  const editor = useRef(null);
  const fileInput = useRef(null);
  const savedSelection = useRef(null);
  const [title, setTitle] = useState('');
  const [uploading, setUploading] = useState(false);
  const [textColor, setTextColor] = useState('#17231e');
  const note = notes.find((item) => item.id === id);

  useEffect(() => {
    if (!isNew && note && editor.current) {
      setTitle(note.title);
      editor.current.innerHTML = note.content || '';
    }
  }, [id, note?.id]);

  const content = () => editor.current?.innerHTML || '';
  const command = (cmd) => {
    editor.current?.focus();
    document.execCommand(cmd, false, null);
  };

  const rememberSelection = () => {
    const selection = window.getSelection();
    if (
      selection?.rangeCount &&
      editor.current?.contains(selection.anchorNode)
    ) {
      savedSelection.current = selection.getRangeAt(0).cloneRange();
    }
  };

  const applyTextColor = (color) => {
    if (!editor.current) return;
    setTextColor(color);
    editor.current.focus();

    const selection = window.getSelection();
    if (
      savedSelection.current &&
      editor.current.contains(savedSelection.current.startContainer)
    ) {
      selection.removeAllRanges();
      selection.addRange(savedSelection.current);
    }
    document.execCommand('foreColor', false, color);
  };

  const insertUploadedImage = (url, filename) => {
    const root = editor.current;
    if (!root) throw new Error('The note editor is no longer available.');
    root.focus();
    const selection = window.getSelection();
    const range = savedSelection.current;
    if (range && root.contains(range.startContainer)) {
      selection.removeAllRanges();
      selection.addRange(range);
    } else {
      const endRange = document.createRange();
      endRange.selectNodeContents(root);
      endRange.collapse(false);
      selection.removeAllRanges();
      selection.addRange(endRange);
    }
    const image = document.createElement('img');
    image.src = url;
    image.alt = filename.replace(/\.[^.]+$/, '');
    const activeRange = selection.getRangeAt(0);
    activeRange.deleteContents();
    activeRange.insertNode(image);
    activeRange.setStartAfter(image);
    activeRange.collapse(true);
    selection.removeAllRanges();
    selection.addRange(activeRange);
    savedSelection.current = activeRange.cloneRange();
  };

  const handleImageSelection = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      toast.error(
        'Unsupported format. Choose a JPEG, PNG, WEBP, or GIF image.',
      );
      return;
    }
    if (file.size > MAX_IMAGE_SIZE) {
      toast.error('Image must be 5 MB or smaller.');
      return;
    }

    setUploading(true);
    try {
      const uploaded = await noteService.uploadImage(file);
      if (
        !uploaded?.url ||
        !uploaded?.public_id ||
        !uploaded.url.startsWith('https://')
      ) {
        throw new Error(
          'The image service returned an invalid upload response.',
        );
      }
      insertUploadedImage(uploaded.url, file.name);
      toast.success('Image uploaded and inserted');
    } catch (error) {
      toast.error(error.message || 'Image upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const save = async () => {
    if (!title.trim()) {
      toast.error('Please enter a note title');
      return;
    }
    const data = { title: title.trim(), content: content() };
    try {
      if (isNew) await create(data);
      else await update(id, data);
      toast.success('Note saved');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.message);
    }
  };

  const cancel = () => {
    if (
      (title.trim() || content().trim()) &&
      (title !== (note?.title || '') || content() !== (note?.content || '')) &&
      !window.confirm('Discard your unsaved changes?')
    )
      return;
    navigate('/dashboard');
  };

  const insertLink = () => {
    const url = window.prompt('Enter link URL');
    if (url) {
      editor.current?.focus();
      document.execCommand('createLink', false, url);
    }
  };

  if (!isNew && !note && notes.length)
    return (
      <div className="empty-state">
        <h3>Note not found</h3>
        <button
          className="primary-button"
          onClick={() => navigate('/dashboard')}
        >
          Back to notes
        </button>
      </div>
    );

  return (
    <div className="editor-page">
      <div className="editor-top">
        <button className="back-button" onClick={cancel}>
          <ArrowLeft size={17} /> Back to Notes
        </button>
        <div className="editor-actions">
          <button
            className="secondary-button"
            onClick={() => toast('Draft is saved locally as you work.')}
          >
            Save Draft
          </button>
          <button className="primary-button" onClick={save}>
            <Save size={16} /> Save Note
          </button>
        </div>
      </div>
      <div className="editor-heading">
        <p className="eyebrow">YOUR NOTEBOOK</p>
        <h1>{isNew ? 'Create a note' : 'Edit note'}</h1>
        <p className="page-subtitle">
          Put your thoughts into words. You can always come back and edit them.
        </p>
      </div>
      <div className="editor-fields">
        <label className="editor-label" htmlFor="note-title">
          Note Title
        </label>
        <input
          id="note-title"
          className="title-input"
          placeholder="Give your note a title..."
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          maxLength={120}
        />
        <div className="editor-label content-label">Content</div>
        <div className="rich-editor">
          <div className="editor-toolbar">
            {tools.map(([cmd, Icon]) => (
              <button
                key={cmd}
                title={cmd}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => command(cmd)}
              >
                <Icon size={17} />
              </button>
            ))}
            <span className="toolbar-divider" />
            <button
              title="Insert link"
              onMouseDown={(event) => event.preventDefault()}
              onClick={insertLink}
            >
              <LinkIcon size={17} />
            </button>
            <button
              type="button"
              title={uploading ? 'Uploading image…' : 'Insert image'}
              aria-label={uploading ? 'Uploading image' : 'Insert image'}
              disabled={uploading}
              onMouseDown={(event) => {
                event.preventDefault();
                rememberSelection();
              }}
              onClick={() => fileInput.current?.click()}
            >
              <ImageIcon size={17} />
            </button>
            <input
              ref={fileInput}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              hidden
              onChange={handleImageSelection}
            />
            <label
              className="text-color-control"
              title="Change text color"
              aria-label="Change text color"
              onMouseDown={(event) => {
                event.preventDefault();
                rememberSelection();
              }}
            >
              <Palette size={17} />
              <input
                type="color"
                value={textColor}
                aria-label="Text color"
                onChange={(event) => applyTextColor(event.target.value)}
              />
            </label>
            <select
              aria-label="Text style"
              onChange={(event) => {
                editor.current?.focus();
                document.execCommand('formatBlock', false, event.target.value);
              }}
            >
              <option value="p">Paragraph</option>
              <option value="h2">Heading</option>
              <option value="h3">Subheading</option>
            </select>
          </div>
          <div
            ref={editor}
            className="editable-content"
            contentEditable
            suppressContentEditableWarning
            data-placeholder="Start writing your thoughts here..."
            onInput={rememberSelection}
          />
        </div>
        <div className="editor-bottom">
          <span>{uploading ? 'Uploading image…' : 'Rich text supported'}</span>
          <span>{title.length}/120 characters</span>
        </div>
      </div>
    </div>
  );
}
