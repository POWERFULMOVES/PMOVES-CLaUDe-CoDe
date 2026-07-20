module.exports = {
  daemon: true,
  run: [{
    method: "shell.run",
    params: {
      env: { CLAUDE_CONFIG_DIR: "{{cwd}}/claude-config" },
      message: "npx -y @anthropic-ai/claude-code@latest",
      input: true
    }
  }]
}
