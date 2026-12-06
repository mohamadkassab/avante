"use client";

import { Fragment, useState } from "react";
import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import type { DocFile } from "@/content/products";
import DocLink, { docLinkSx } from "@/components/DocLink";

/**
 * A doc link that may stand for several files (e.g. one Electrical Drawing per
 * hood variant). One file: a plain link. Several: the link opens a list of
 * them. Renders nothing for an empty list, so no link points nowhere.
 */
export default function DocMenu({
  files,
  icon,
  label,
}: {
  files: DocFile[];
  icon?: ReactNode;
  label: string;
}) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  if (files.length === 0) return null;
  if (files.length === 1) return <DocLink href={files[0].href} icon={icon} label={label} />;

  const open = Boolean(anchorEl);
  return (
    <>
      <Box
        component="button"
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={(e: React.MouseEvent<HTMLElement>) => setAnchorEl(e.currentTarget)}
        sx={{ ...docLinkSx, background: "none", border: 0, p: 0, font: "inherit" }}
      >
        {/* The icon arrives from the Server Component as a prop; as a bare
            sibling of the label React logs a missing-key error on hydration. */}
        <Fragment key="icon">{icon}</Fragment>
        {label}
      </Box>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        slotProps={{
          paper: {
            sx: {
              mt: "var(--doclink-menu-offset)",
              borderRadius: "var(--doclink-menu-radius)",
              boxShadow: "var(--doclink-menu-shadow)",
            },
          },
        }}
      >
        {files.map((file) => (
          <MenuItem
            key={file.href}
            component="a"
            href={file.href}
            onClick={() => setAnchorEl(null)}
            sx={{ fontSize: "var(--doclink-menu-font-size)" }}
          >
            {file.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
