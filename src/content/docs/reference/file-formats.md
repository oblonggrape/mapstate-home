---
title: File formats
description: A quick comparison of supported import and export formats.
sidebar:
  order: 1
---

| Format | Import | Export | Useful for |
| --- | --- | --- | --- |
| GeoJSON | Yes | Yes | Geographic data and exchange with mapping tools. |
| CSV | Yes | Yes | Flat tables, templates, and spreadsheet exchange. |
| Excel (`.xlsx`) | Yes | Yes | Workbook-based data exchange. |

Review the app's import mapping and validation prompts for each dataset. Format support does not guarantee that every workbook layout or geometry is supported.

## Coordinates

Verify the position of imported records before using them in the field. GeoJSON uses longitude, latitude coordinate order. For tables, review how the app maps your coordinate columns.

## Export scope

An export reflects current fields and statuses. Hidden table columns are still included in layer exports. Edit history and observations are not a full part of the flattened export.

## Other formats

GeoPackage, PDF export, attachments, and advanced workbook customization are not covered by this guide. Check the current beta before planning a workflow around these features.
