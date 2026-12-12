---
title: Import and export
description: Bring in source data and export current records.
sidebar:
  order: 3
---

## Import records

Open a job's workspace and choose its import action. Supported input formats are GeoJSON, CSV, and Excel. Start with a small sample and review the field mapping before accepting the import.

You can export a CSV import template from the workspace to prepare data in the expected structure.

## Export a layer

On iPhone or iPad, open **Loaded layers → a layer → Export layer**. On Mac, use **Export layer**, or export selected records from the row context menu.

Exports support GeoJSON, CSV, and Excel (`.xlsx`). On Mac, the available scope includes all layer records, the current filtered set, or selected records.

## Check the result

Open the exported file, verify its record count and a few values, and confirm that the selected scope matches what you intended.

:::caution[An export is not a full backup]
Layer exports flatten the current fields, statuses, and coordinates. They do not include complete edit history or observations. Full project backup and recovery tooling remains pending in the prototype.
:::

See [file formats](../../reference/file-formats/) for a quick comparison.
