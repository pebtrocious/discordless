import Link from 'next/link';

export default function Footer() {
	return (
		<footer className='bg-background border-t border-border mt-auto'>
			<div className='mx-auto flex max-w-7xl flex-col items-center justify-center gap-4 px-4 py-7 text-center text-sm text-muted-foreground sm:px-6 md:flex-row md:justify-between md:gap-8 md:text-left'>
				<div>
					This project is closed. The website is a static archive of its state
					from 28 December 2026 and is no longer updated. It uses no cookies,
					analytics or ads.
				</div>

				<Link
					href='/'
					className='text-foreground font-semibold hover:text-primary transition-colors'
				>
					discordless
				</Link>
			</div>
		</footer>
	);
}
