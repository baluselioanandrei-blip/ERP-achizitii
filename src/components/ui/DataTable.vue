<!--
  A table for the list pages. On a narrow screen it scrolls left-right inside
  its own box, so the page never scrolls sideways.
  Props: columns (Array of { key, label, class? }, required: class is added to
         the header and the cells of that column, e.g. 'text-right'),
         rows (Array of objects, required),
         rowKey (String, default 'id': the field that tells the rows apart),
         caption (String, default '': read by screen readers only)
  Emits: none
  Slots: cell-<key> ({ row }: the content of that column's cells; without
         it the cell shows row[key])
-->
<script setup>
defineProps({
  columns: { type: Array, required: true },
  rows: { type: Array, required: true },
  rowKey: { type: String, default: 'id' },
  caption: { type: String, default: '' },
})
</script>

<template>
  <div class="overflow-x-auto rounded-xl border border-gray-300 bg-white">
    <table class="w-full min-w-[720px] text-left text-sm">
      <caption v-if="caption" class="sr-only">{{ caption }}</caption>
      <thead class="bg-brand-pale text-gray-700">
        <tr>
          <th v-for="column in columns" :key="column.key" scope="col" class="px-4 py-3 font-semibold" :class="column.class">
            {{ column.label }}
          </th>
        </tr>
      </thead>
      <tbody class="divide-y divide-gray-200">
        <tr v-for="row in rows" :key="row[rowKey]" class="hover:bg-gray-50">
          <td v-for="column in columns" :key="column.key" class="px-4 py-3 text-gray-900" :class="column.class">
            <slot :name="`cell-${column.key}`" :row="row">{{ row[column.key] }}</slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
