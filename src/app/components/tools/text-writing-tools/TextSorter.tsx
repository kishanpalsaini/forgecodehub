'use client';

import { useState, ChangeEvent } from 'react';
import styles from './Tool.module.css';

type SortOrder = 'asc' | 'desc';

export default function TextSorter() {
  const [text, setText] = useState<string>('');
  const [output, setOutput] = useState<string>('');

const sort = (order: SortOrder): void => {
  // Split on both \n and \r\n, trim, remove empty lines
  let items = text
    .split(/\r?\n/)
    .map(line => line.trim())
    .filter(line => line !== '');

  // If only one line was entered, try splitting by comma or whitespace
  if (items.length === 1) {
    items = items[0]
      .split(/[,\s]+/)
      .map(item => item.trim())
      .filter(item => item !== '');
  }

  const sorted = [...items].sort((a, b) =>
    a.localeCompare(b, undefined, { sensitivity: 'base', numeric: true })
  );

  if (order === 'desc') sorted.reverse();

  setOutput(sorted.join('\n'));
};

  const copyToClipboard = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(output);
      alert('✅ Copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleTextChange = (e: ChangeEvent<HTMLTextAreaElement>): void => {
    setText(e.target.value);
  };

  return (
    <div>
      <h2 className={styles.toolTitle}>🔤 Text Sorter (A→Z)</h2>
      <p className={styles.toolDescription}>
        Sort your lines alphabetically in ascending or descending order.
      </p>

      <textarea
        className={styles.textarea}
        placeholder="Enter each line to sort (one per line)..."
        value={text}
        onChange={handleTextChange}
        rows={10}
      />

      {/* Add this hint line right below the textarea */}
      <p style={{ fontSize: '0.78rem', color: '#888', marginTop: '6px' }}>
        💡 Enter one item per line — each line will be sorted separately.
      </p>

      <div className={styles.buttonGrid}>
        <button
          onClick={() => sort('asc')}
          className={`${styles.btn} ${styles.btnBlue}`}
          type="button"
        >
          Sort A → Z
        </button>
        <button
          onClick={() => sort('desc')}
          className={`${styles.btn} ${styles.btnPurple}`}
          type="button"
        >
          Sort Z → A
        </button>
      </div>

      {output && (
        <div className={styles.outputContainer}>
          <div className={styles.outputHeader}>
            <h3 className={styles.outputTitle}>Sorted Result:</h3>
            <button onClick={copyToClipboard} className={styles.copyBtn} type="button">
              📋 Copy
            </button>
          </div>
          <textarea
            className={styles.outputArea}
            value={output}
            readOnly
            rows={10}
          />
        </div>
      )}
    </div>
  );
}