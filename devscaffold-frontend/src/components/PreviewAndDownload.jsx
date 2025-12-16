import React, { useState } from "react";
import {
  Loader2,
  Download,
  CheckCircle2,
  FileCode,
  ChevronLeft,
  ChevronDown,
  ChevronRight,
  Folder,
  File,
  Edit3,
  Save,
  Plus,
  Trash2
} from "lucide-react";

/* DEFAULT STRUCTURE (Editable & Dynamic) */
const defaultStructure = {
  src: {
    components: {
      "Navbar.jsx": "",
      "ProductCard.jsx": "",
      "Footer.jsx": ""
    },
    pages: {
      "Home.jsx": "",
      "Product.jsx": "",
      "Checkout.jsx": ""
    },
    context: {
      "CartContext.jsx": ""
    },
    utils: {
      "formatPrice.js": ""
    },
    "App.jsx": "",
    "main.jsx": ""
  }
};

/* ---------------- FOLDER TREE COMPONENT ---------------- */
function FolderTree({ tree, updateTree }) {
  const [openFolders, setOpenFolders] = useState({});
  const [editing, setEditing] = useState(null);
  const [editValue, setEditValue] = useState("");

  const toggle = (name) => {
    setOpenFolders({ ...openFolders, [name]: !openFolders[name] });
  };

  const handleRename = (oldName, newName, parent) => {
    const updated = { ...tree };
    const ref = parent ? parent : updated;

    ref[newName] = ref[oldName];
    delete ref[oldName];
    updateTree(updated);
  };

  const renderTree = (obj, parent) =>
    Object.entries(obj).map(([name, content]) => {
      const isFolder = typeof content === "object";

      const isOpen = openFolders[name];
      const isEditing = editing === name;

      return (
        <div key={name} className="ml-4 mt-1">
          <div className="flex items-center gap-2">

            {/* Toggle button */}
            {isFolder ? (
              <button onClick={() => toggle(name)} className="text-green-400">
                {isOpen ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
              </button>
            ) : (
              <span className="w-[15px]" />
            )}

            {/* Icon */}
            {isFolder ? (
              <Folder size={16} className="text-yellow-400" />
            ) : (
              <File size={14} className="text-gray-300" />
            )}

            {/* EDIT MODE */}
            {isEditing ? (
              <input
                className="bg-zinc-900 border border-green-600 rounded px-2 text-sm text-white"
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
              />
            ) : (
              <span className="text-white text-sm">{name}</span>
            )}

            {/* EDIT & SAVE BUTTONS */}
            {!isEditing && (
              <button
                className="text-green-400"
                onClick={() => {
                  setEditing(name);
                  setEditValue(name);
                }}
              >
                <Edit3 size={14} />
              </button>
            )}

            {isEditing && (
              <button
                className="text-blue-400"
                onClick={() => {
                  handleRename(name, editValue, parent || tree);
                  setEditing(null);
                }}
              >
                <Save size={14} />
              </button>
            )}

            {/* DELETE BUTTON */}
            <button
              className="text-red-400"
              onClick={() => {
                const updated = { ...tree };
                const ref = parent ? parent : updated;
                delete ref[name];
                updateTree(updated);
              }}
            >
              <Trash2 size={14} />
            </button>
          </div>

          {/* CHILDREN */}
          {isFolder && isOpen && (
            <div className="ml-4 border-l border-green-800 pl-3">
              {renderTree(content, content)}
            </div>
          )}
        </div>
      );
    });

  return <div>{renderTree(tree)}</div>;
}

/* ---------------- MAIN PREVIEW COMPONENT ---------------- */
const PreviewAndDownload = ({ configData, onBack }) => {
  const [structure, setStructure] = useState(defaultStructure);
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [zipUrl, setZipUrl] = useState("");

  const handleGenerate = () => {
    setLoading(true);

    setTimeout(() => {
      setGenerated(true);
      setLoading(false);
      setZipUrl("https://example.com/generated.zip");

      configData.repoUrl = `https://github.com/${configData.projectName || "user"}/${configData.projectName || "repo"}`;
    }, 1800);
  };

  return (
    <div className="bg-black bg-opacity-80 backdrop-blur-md rounded-xl border border-green-600 p-8 shadow-lg">

      <h2 className="text-2xl font-bold text-white mb-6">Preview & Generate</h2>

      {/* BEFORE GENERATION */}
      {!generated ? (
        <>
          {/* FOLDER STRUCTURE */}
          <div className="bg-zinc-900 p-6 rounded-lg border border-green-800 mb-6 shadow-md">
            <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
              <Folder size={18} className="text-yellow-400" />
              Folder Structure (Editable)
            </h3>

            <FolderTree tree={structure} updateTree={setStructure} />
          </div>

          {/* CONFIGURATION SUMMARY */}
          <div className="bg-zinc-900 p-6 rounded-lg border border-green-800 mb-6 shadow-md space-y-4">
            <h3 className="text-lg font-semibold text-white">Configuration Summary</h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-400 text-sm">Project Name</p>
                <p className="text-white font-medium">{configData.projectName}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Tech</p>
                <p className="text-white font-medium">{configData.tech}</p>
              </div>

              <div>
                <p className="text-gray-400 text-sm">Features</p>
                <p className="text-white font-medium">{configData.features.length} selected</p>
              </div>
            </div>
          </div>

          {/* BUTTONS */}
          <div className="flex gap-4">
            <button
              onClick={onBack}
              className="flex-1 bg-gray-800 hover:bg-gray-700 p-3 rounded-lg text-white flex items-center justify-center gap-2 border border-green-700"
            >
              <ChevronLeft size={18} className="text-green-400" />
              Back
            </button>

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="flex-1 bg-green-600 hover:bg-green-700 p-3 rounded-lg text-white flex items-center justify-center gap-2 shadow-md"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <FileCode size={18} />
                  Generate Project
                </>
              )}
            </button>
          </div>
        </>
      ) : (
        /* SUCCESS SCREEN */
        <div className="text-center py-10">
          <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />

          <h3 className="text-2xl text-white font-bold mb-2">Project Ready!</h3>

          <a
            href={zipUrl}
            download
            className="bg-green-600 hover:bg-green-700 p-3 rounded-lg text-white flex items-center justify-center gap-2 max-w-sm mx-auto mb-4"
          >
            <Download size={20} />
            Download ZIP
          </a>

          <a
            href={configData.repoUrl}
            target="_blank"
            className="bg-gray-800 hover:bg-gray-700 p-3 rounded-lg text-white flex items-center justify-center gap-2 max-w-sm mx-auto border border-green-700"
          >
            <FileCode size={20} />
            Open Repository
          </a>

          <button
            onClick={onBack}
            className="mt-6 bg-gray-800 hover:bg-gray-700 p-3 rounded-lg text-white max-w-sm mx-auto border border-green-700 flex items-center justify-center gap-2"
          >
            <ChevronLeft size={18} className="text-green-400" />
            Back
          </button>
        </div>
      )}
    </div>
  );
};

export default PreviewAndDownload;
