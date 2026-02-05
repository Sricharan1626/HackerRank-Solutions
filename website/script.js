const GITHUB_USER = "Sricharan1626";
const REPO_NAME = "HackerRank-Solutions";
const FOLDER_PATH = "HackerRank_Solutions/Python";

const fileList = document.getElementById("file-list");
const codeBlock = document.getElementById("code");

async function loadFiles() {
  const url = `https://api.github.com/repos/${GITHUB_USER}/${REPO_NAME}/contents/${FOLDER_PATH}`;
  const res = await fetch(url);
  const files = await res.json();

  files.forEach(file => {
    if (file.name.endsWith(".py")) {
      const li = document.createElement("li");
      li.textContent = file.name;
      li.onclick = () => loadCode(file.url);
      fileList.appendChild(li);
    }
  });
}

async function loadCode(fileUrl) {
  const res = await fetch(fileUrl);
  const data = await res.json();
  const code = atob(data.content);

  codeBlock.textContent = code;
  Prism.highlightAll();
}

loadFiles();
