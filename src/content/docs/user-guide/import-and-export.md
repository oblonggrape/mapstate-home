---
title: Import and export
description: Map file columns to fields, bring records into a work layer, and export current results.
sidebar:
  order: 3
---

## Start with a file

Open a project's workspace and choose **Import records**. Choose a GeoJSON, CSV, or Excel (`.xlsx`) file. For a workbook, select the worksheet you want to use.

GeoJSON carries geographic shapes and attributes. CSV and Excel use mapped latitude and longitude columns for point locations. Records without locations can still be used in a table.

## Map your fields

Field mapping tells MapState what each column means. Match your source columns to record ID, name, coordinates, and the available attribute fields. Review field types so identifiers with leading zeros stay text and numeric fields contain valid numbers.

Choose how the layer will be used:

- **Work records** map to the project's existing task template. Review the preview for unmapped columns, which are not added automatically.
- **Reference layers** keep their own selected columns and field types. Use them for supporting information such as parcels or an asset inventory. They do not contribute to work progress unless the source is promoted to Work.

You can export a blank CSV import template from the workspace to prepare a file with the expected headers.

## Map incoming statuses

For work records, choose the status column and map its values to the available workflow stages. For example, you can map a source value of “Not started” to **Pending**, or “Finished” to **Complete**. Blank or unmapped status columns start records at Pending; nonempty status values need a valid mapping.

Check the import preview and resolve validation errors before importing. Each import creates a new layer. Re-importing a file does not merge changes into existing records.

## Set up the work flow

In **Catalog → Source defaults**, configure the work statuses for the source layer. The default stages are Pending, Approved, In Progress, On Hold, Complete, and Closed. You can change labels, order, colors, and categories, and add stages.

For an inspection project, you might label stages “Ready to visit,” “On site,” and “Reviewed.” The stage's category determines whether it counts as pending, active, paused, completed, or closed. Changing its display order does not mark records complete.

Attention flags are separate from workflow stages. A record can need attention without losing its current stage. Project settings control which work layers contribute to progress.

## Record updates in the field

Find records on the map or in the table, update supported fields, and change their work status as the job progresses. Saved data remains available locally. Online map backgrounds and shared updates need connectivity.

## Export the results

Export current layer data as GeoJSON, CSV, or Excel (`.xlsx`). Use GeoJSON for lines and polygons; CSV and Excel support point coordinates and tabular data.

On iPhone or iPad, open **Loaded layers → a layer → Export layer**. On Mac, use **Export layer**, or export selected records from the row context menu. Mac export scopes include all records, the current filtered set, or selected records.

Exports use saved current values and work statuses. Hidden table columns are included. Open the exported file and verify the record count, a few values, and the intended scope before sharing it.

:::caution[An export is not a full backup]
Layer exports do not include complete edit history, observations, or workflow configuration. Re-importing an export creates a new layer rather than restoring the original project.
:::

See [file formats](../../reference/file-formats/) for format details.
