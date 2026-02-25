import React from 'react'
import styles from './css/Home.module.css'
import { ActionIcon, Button, CopyButton, Divider, rem, Text, Tooltip } from '@mantine/core'
import { IconCheck, IconCopy } from '@tabler/icons-react'
import deomImg from '../img/demo.png';

function getRandomAlienSymbols(minCount = 3) {
  const alienSymbols = [
    '𐊀', '𐊁', '𐊂', '𐊃', '𐊄', '𐊅', '𐊆', '𐊇', '𐊈', '𐊉', // Lydian
    '𐌰', '𐌱', '𐌲', '𐌳', '𐌴', '𐌵', '𐌶', '𐌷', '𐌸', '𐌹', // Gothic
    '⎊', '⎋', '⎌', '⎍', '⎎', '⎏', '⎐', '⎑', '⎒', '⎓',       // Geometric Shapes
    '☉', '☊', '☋', '☌', '☍', '☎', '☏', '☐', '☑', '☒',       // Miscellaneous Symbols
    '⚀', '⚁', '⚂', '⚃', '⚄', '⚅', '⚆', '⚇', '⚈', '⚉',       // Dice Symbols
  ];

  const result: string[] = [];
  const usedIndices = new Set();

  while (result.length < minCount) {
    const randomIndex = Math.floor(Math.random() * alienSymbols.length);

    // Ensure unique symbols
    if (!usedIndices.has(randomIndex)) {
      usedIndices.add(randomIndex);
      result.push(alienSymbols[randomIndex]);
    }
  }

  return result;
}

function Home() {
  return (
    <div className={styles.wrap}>
      <div className={styles.card}>
        <div className={styles.column + ' ' + styles.info}>
          <Text
            size='xl'
            fw={500}
            c="#1d2327"
          >Welcome to Addifect</Text>
          <Text size='xs' my="md">
            Launch the studio to start building. Access your Artboard Canvas, manage global design assets, and configure high-performance motion effects in a distraction-free environment.</Text>
          <div style={{ display: 'flex', gap: 8 }}>
            <Button color="#94A3B8" autoContrast size='xs' fw={400}
              component="a"
              href="/__addifect/studio/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#fff"
              }}
            >
              Open Studio
            </Button>
            <Button variant="outline" color="gray" size='xs' fw={400}
              component="a"
              href=" https://youtu.be/1UJn6lV1yrw"
              target="_blank"
              rel="noopener noreferrer"
            >
              Watch a Video
            </Button>
          </div>
        </div>
        <div className={styles.column}>
          <img className={styles.img} src={deomImg} width="365px" height="206px" />
        </div>
      </div>
    </div >
  )
}

export default Home
