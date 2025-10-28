function ts() {
  return new Date().toISOString();
}

function info(msg) {
  console.log(`[INFO] [${ts()}] ${msg}`);
}

function warn(msg) {
  console.warn(`[WARN] [${ts()}] ${msg}`);
}

function error(msg) {
  console.error(`[ERROR] [${ts()}] ${msg}`);
}

module.exports = {info, warn, error};
