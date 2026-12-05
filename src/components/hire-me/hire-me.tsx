import { Download, UserPlus } from "lucide-react";
import styles from "./hire-me.module.scss";

const resumes = [
	{
		title: "Software Engineer Resume",
		file: "derickmoncado-resume-2026.pdf",
	},
	{
		title: "Developer Advocate/Relations Resume",
		file: "derickmoncado-resume-2026-devrel.pdf",
	},
];

export default function HireMe() {
	return (
		<section className={styles["hire-me"]} id="hire-me" aria-labelledby="hire-me-heading">
			<h2 id="hire-me-heading">Hire Me <UserPlus aria-hidden="true" /></h2>
			<div className={styles["hire-me__resumes"]}>
				{resumes.map(({ title, file }) => (
					<div className={styles["hire-me__resume"]} key={file}>
						<h3>{title}</h3>
						<a className={styles["hire-me__download"]} href={`/images/resumes/_my-resume/${file}`} download aria-label={`Download ${title}`}>
							Download <Download aria-hidden="true" />
						</a>
						<p className={styles["hire-me__updated"]}>last updated December 2026</p>
					</div>
				))}
			</div>
		</section>
	);
}
