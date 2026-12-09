import type { Metadata } from "next";
import Link from "next/link";
import {
  FiArrowLeft,
  FiArrowUpRight,
  FiDownload,
  FiFileText,
} from "react-icons/fi";
import styles from "./resume.module.css";

const PDF_URL = "/resume.pdf";
const PDF_VIEWER_URL = "/resume.pdf#navpanes=0&view=FitH";
const PDF_FILENAME = "Rohit-Choudhari-Resume.pdf";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "View and download the resume of Rohit Choudhari, Senior Software Engineer.",
};

export default function ResumePage() {
  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <div>
          <span className={styles.eyebrow}>Resume · PDF</span>
          <h1 className={styles.title}>Rohit Choudhari</h1>
        </div>
        <div className={styles.actions}>
          <a
            href={PDF_URL}
            download={PDF_FILENAME}
            className={styles.primaryButton}
          >
            <FiDownload aria-hidden="true" />
            Download PDF
          </a>
          <a
            href={PDF_URL}
            target="_blank"
            rel="noreferrer"
            className={styles.secondaryButton}
          >
            Open in new tab
            <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className={styles.viewerShell}>
        <object
          data={PDF_VIEWER_URL}
          type="application/pdf"
          className={styles.viewer}
          aria-label="Rohit Choudhari Resume PDF"
        >
          <div className={styles.fallback}>
            <FiFileText className={styles.fallbackIcon} aria-hidden="true" />
            <p className={styles.fallbackTitle}>
              Inline PDF preview isn&apos;t supported in this browser.
            </p>
            <p className={styles.fallbackText}>
              You can open or download the exact PDF directly below.
            </p>
            <div className={styles.fallbackActions}>
              <a
                href={PDF_URL}
                download={PDF_FILENAME}
                className={styles.primaryButton}
              >
                <FiDownload aria-hidden="true" />
                Download PDF
              </a>
              <a
                href={PDF_URL}
                target="_blank"
                rel="noreferrer"
                className={styles.secondaryButton}
              >
                Open PDF
                <FiArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </object>
      </div>

      <footer className={styles.footer}>
        <Link href="/">
          <FiArrowLeft aria-hidden="true" />
          Back to home
        </Link>
        <a href={PDF_URL} download={PDF_FILENAME}>
          <FiDownload aria-hidden="true" />
          {PDF_FILENAME}
        </a>
      </footer>
    </div>
  );
}
