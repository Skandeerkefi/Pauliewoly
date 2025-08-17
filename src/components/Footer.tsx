import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { FaKickstarterK } from "react-icons/fa"; // Kick icon approximation
import { FaDiscord, FaXTwitter } from "react-icons/fa6"; // Discord, X

export function Footer() {
	const currentYear = new Date().getFullYear();

	return (
		<footer className='py-8 mt-16 border-t border-[#3b428a]/40 bg-[#0b0c1c] text-white'>
			<div className='container mx-auto'>
				<div className='grid grid-cols-1 gap-8 md:grid-cols-3'>
					{/* About */}
					<div>
						<h3 className='mb-3 text-lg font-bold text-[#7d9fb9]'>Pauliewoly</h3>
						<p className='text-sm text-white/80'>
							Join Pauliewoly&apos;s community for exciting gambling streams,
							giveaways, and more. Use affiliate code{" "}
							<span className='font-semibold text-[#3b428a]'>Pauliewoly</span> on
							Rainbet.
						</p>
					</div>

					{/* Links */}
					<div>
						<h3 className='mb-3 text-lg font-bold text-[#7d9fb9]'>Links</h3>
						<div className='grid grid-cols-2 gap-2'>
							<Link
								to='/'
								className='text-sm text-white/70 transition-colors hover:text-[#7d9fb9]'
							>
								Home
							</Link>
							<Link
								to='/leaderboard'
								className='text-sm text-white/70 transition-colors hover:text-[#7d9fb9]'
							>
								Leaderboard
							</Link>
							<Link
								to='/terms'
								className='text-sm text-white/70 transition-colors hover:text-[#7d9fb9]'
							>
								Terms & Conditions
							</Link>
							<Link
								to='/privacy'
								className='text-sm text-white/70 transition-colors hover:text-[#7d9fb9]'
							>
								Privacy Policy
							</Link>
						</div>
					</div>

					{/* Social */}
					<div>
						<h3 className='mb-3 text-lg font-bold text-[#7d9fb9]'>Connect</h3>
						<div className='flex gap-3'>
							<a
								href='https://kick.com/Pauliewoly'
								target='_blank'
								rel='noreferrer'
								className='flex items-center justify-center transition-colors bg-[#3b428a]/30 rounded-full w-9 h-9 hover:bg-[#3b428a] text-white'
							>
								<FaKickstarterK className='w-5 h-5' />
							</a>
							<a
								href='https://x.com/Mister7ee'
								target='_blank'
								rel='noreferrer'
								className='flex items-center justify-center transition-colors bg-[#3b428a]/30 rounded-full w-9 h-9 hover:bg-[#3b428a] text-white'
							>
								<FaXTwitter className='w-5 h-5' />
							</a>
							<a
								href='https://discord.gg/YmvDexVt'
								target='_blank'
								rel='noreferrer'
								className='flex items-center justify-center transition-colors bg-[#3b428a]/30 rounded-full w-9 h-9 hover:bg-[#3b428a] text-white'
							>
								<FaDiscord className='w-5 h-5' />
							</a>
						</div>
					</div>
				</div>

				{/* Bottom Bar */}
				<div className='pt-4 mt-8 text-sm text-center text-white/60 border-t border-[#3b428a]/40'>
					<p className='flex flex-wrap items-center justify-center gap-1 text-sm'>
						© {currentYear} Pauliewoly. Made with
						<Heart className='w-3 h-3 mx-1 text-[#7d9fb9]' />
						for the community by{" "}
						<a
							href='https://www.linkedin.com/in/skander-kefi/'
							target='_blank'
							rel='noreferrer'
							className='font-medium text-[#7d9fb9] hover:text-white transition-colors'
						>
							Skander
						</a>
					</p>
				</div>
			</div>
		</footer>
	);
}
