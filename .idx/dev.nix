{ pkgs, ... }: {
  # We use a stable, modern channel
  channel = "stable-24.05";

  # Hardware/Tool definitions
  packages = [
    pkgs.go
    pkgs.nodejs_20
    pkgs.gnumake
    pkgs.sqlite
  ];

  # Setup paths for Go
  env = {
    GOROOT = "${pkgs.go}/share/go";
  };

  idx = {
    # Essential extensions
    extensions = [
      "golang.go"
      "bradlc.vscode-tailwindcss"
    ];

    # The Web Preview logic
    previews = {
      enable = true;
      previews = {
        web = {
          # This command tells IDX to enter the frontend and start the engine
          command = ["bash" "-c" "cd packages/frontend && npm run dev -- --port $PORT --host 0.0.0.0"];
          manager = "web";
        };
      };
    };
    workspace = {
      onCreate = {
        install = "cd packages/frontend && npm install";
      };
    };
  };
}