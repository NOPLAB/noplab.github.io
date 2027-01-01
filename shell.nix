{ pkgs ? import <nixpkgs> { } }:

pkgs.mkShell {
  packages = [
    pkgs.nodejs_22 # Same major version as .github/workflows/deploy.yml
    pkgs.pnpm
  ];

  # sharp's prebuilt binary links against libstdc++, which NixOS has no global copy of.
  LD_LIBRARY_PATH = pkgs.lib.makeLibraryPath [ pkgs.stdenv.cc.cc.lib ];
}
