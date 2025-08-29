import argparse
from pathlib import Path
from typing import Iterable


PRINTABLE_BYTE_RANGES = [
    (0x09, 0x0D),  # tab, LF, VT, FF, CR
    (0x20, 0x7E),  # space to ~
]


def is_printable_byte(byte_val: int) -> bool:
    for start, end in PRINTABLE_BYTE_RANGES:
        if start <= byte_val <= end:
            return True
    return False


def is_probably_text_file(path: Path, sample_size: int = 4096) -> bool:
    try:
        with path.open("rb") as f:
            sample = f.read(sample_size)
    except Exception:
        return False

    if not sample:
        return True

    if b"\x00" in sample:
        return False

    printable = sum(1 for b in sample if is_printable_byte(b))
    ratio = printable / len(sample)
    return ratio >= 0.85


def iter_files(root: Path) -> Iterable[Path]:
    for p in sorted(root.rglob("*")):
        if p.is_file():
            yield p


def merge_folder_to_single_txt(
    folder: Path, output_file: Path, skip_patterns: Iterable[str]
) -> None:
    output_file = output_file.resolve()
    folder = folder.resolve()

    with output_file.open("w", encoding="utf-8", newline="") as out:
        for file_path in iter_files(folder):
            # Skip the output file and any skip patterns
            if file_path.resolve() == output_file:
                continue
            if any(file_path.match(pattern) for pattern in skip_patterns):
                continue

            # Heuristic skip for obvious binaries by extension
            if file_path.suffix.lower() in {
                ".exe",
                ".dll",
                ".so",
                ".dylib",
                ".bin",
                ".jpg",
                ".jpeg",
                ".png",
                ".gif",
                ".webp",
                ".ico",
                ".pdf",
                ".zip",
                ".tar",
                ".gz",
                ".bz2",
                ".7z",
                ".rar",
                ".mp3",
                ".wav",
                ".mp4",
                ".mov",
                ".avi",
                ".mkv",
            }:
                continue

            if not is_probably_text_file(file_path):
                continue

            rel = file_path.relative_to(folder)
            header = f"--- START FILE: {rel.as_posix()} ---\n"
            footer = f"\n--- END FILE: {rel.as_posix()} ---\n\n"

            out.write(header)
            try:
                with file_path.open("r", encoding="utf-8", errors="replace") as f:
                    while True:
                        chunk = f.read(8192)
                        if not chunk:
                            break
                        out.write(chunk)
            except Exception as e:
                out.write(f"[Error reading file: {e}]\n")

            out.write(footer)


def main() -> None:
    parser = argparse.ArgumentParser(
        description=(
            "Merge all text-like files in a folder into a single combined.txt, "
            "skipping likely-binary files."
        )
    )
    parser.add_argument(
        "folder",
        nargs="?",
        default=".",
        help="Folder to scan (default: current directory)",
    )
    parser.add_argument(
        "-o",
        "--output",
        default="combined.txt",
        help="Output file path (default: combined.txt)",
    )
    parser.add_argument(
        "--skip",
        action="append",
        default=[],
        help=(
            "Glob pattern to skip (can be used multiple times), e.g. --skip 'node_modules/**'"
        ),
    )

    args = parser.parse_args()
    folder = Path(args.folder)
    output = Path(args.output)

    if not folder.exists() or not folder.is_dir():
        raise SystemExit(f"Folder does not exist or is not a directory: {folder}")

    # Always skip common large directories by default, user can override by not matching
    default_skips = [
        "**/node_modules/**",
        "**/.git/**",
        "**/.venv/**",
        "**/venv/**",
        "**/__pycache__/**",
    ]
    skip_patterns = [*default_skips, *args.skip]

    merge_folder_to_single_txt(folder, output, skip_patterns)


if __name__ == "__main__":
    main()


