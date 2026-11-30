var e={"mirror-fanout":`<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="One working tree pushes through a single torii mirror sync command to three platforms at once: GitLab as the primary, GitHub and Codeberg as replicas. Each remote keeps its own credentials and its own CI, and a failure on one replica does not stop the others.">
	<defs>
		<marker id="mf-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
		<marker id="mf-arrow-live" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="#FF4C4C" />
		</marker>
	</defs>

	<!-- the working tree -->
	<rect x="20" y="112" width="150" height="60" rx="2" fill="none" stroke="currentColor" />
	<text x="95" y="138" font-size="13" text-anchor="middle" fill="currentColor">working tree</text>
	<text x="95" y="156" font-size="10" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.6">one .git, one history</text>

	<!-- the command -->
	<line x1="170" y1="142" x2="224" y2="142" stroke="#FF4C4C" marker-end="url(#mf-arrow-live)" />
	<rect x="230" y="118" width="150" height="48" rx="2" fill="none" stroke="#FF4C4C" />
	<text x="305" y="147" font-size="12" text-anchor="middle" font-family="monospace" fill="#FF4C4C">torii mirror sync</text>

	<!-- fan out -->
	<path d="M 380 142 C 420 142, 430 62, 470 62" fill="none" stroke="currentColor"
		marker-end="url(#mf-arrow)" />
	<path d="M 380 142 L 470 142" fill="none" stroke="currentColor" marker-end="url(#mf-arrow)" />
	<path d="M 380 142 C 420 142, 430 222, 470 222" fill="none" stroke="currentColor"
		marker-end="url(#mf-arrow)" />

	<!-- the platforms -->
	<rect x="476" y="38" width="220" height="48" rx="2" fill="none" stroke="#FF4C4C" />
	<text x="492" y="60" font-size="12" font-family="monospace" fill="#FF4C4C">gitlab</text>
	<text x="492" y="76" font-size="10" font-family="monospace" fill="#FF4C4C" fill-opacity="0.75">primary · CI runs here</text>

	<rect x="476" y="118" width="220" height="48" rx="2" fill="none" stroke="currentColor" />
	<text x="492" y="140" font-size="12" font-family="monospace" fill="currentColor">github</text>
	<text x="492" y="156" font-size="10" font-family="monospace" fill="currentColor"
		fill-opacity="0.6">replica · own token</text>

	<rect x="476" y="198" width="220" height="48" rx="2" fill="none" stroke="currentColor" />
	<text x="492" y="220" font-size="12" font-family="monospace" fill="currentColor">codeberg</text>
	<text x="492" y="236" font-size="10" font-family="monospace" fill="currentColor"
		fill-opacity="0.6">replica · own token</text>

	<!-- what the model buys -->
	<line x1="20" y1="270" x2="700" y2="270" stroke="currentColor" stroke-opacity="0.25" />
	<text x="20" y="290" font-size="11" font-family="monospace" fill="currentColor"
		fill-opacity="0.65">one push · one set of refs · a replica that rejects does not roll back the others</text>
</svg>
`,"snapshot-timeline":`<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="Commits run along a line as the shared history. Snapshots sit beside it as local marks taken before risky operations, never as commits, so they never reach a remote. A hard reset moves the branch back along the commit line, and torii snapshot restore brings the working tree back from the mark taken just before it.">
	<defs>
		<marker id="st-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
		<marker id="st-arrow-live" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="#FF4C4C" />
		</marker>
	</defs>

	<!-- the commit line -->
	<text x="20" y="70" font-size="11" font-family="monospace" fill="currentColor"
		fill-opacity="0.6">history · pushed</text>
	<line x1="20" y1="100" x2="690" y2="100" stroke="currentColor" marker-end="url(#st-arrow)" />
	<circle cx="90" cy="100" r="6" fill="none" stroke="currentColor" />
	<circle cx="250" cy="100" r="6" fill="none" stroke="currentColor" />
	<circle cx="410" cy="100" r="6" fill="none" stroke="currentColor" />
	<circle cx="570" cy="100" r="6" fill="none" stroke="currentColor" />
	<text x="90" y="88" font-size="10" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.55">c1</text>
	<text x="250" y="88" font-size="10" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.55">c2</text>
	<text x="410" y="88" font-size="10" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.55">c3</text>
	<text x="570" y="88" font-size="10" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.55">c4</text>

	<!-- snapshots hang below, off the history -->
	<line x1="250" y1="100" x2="250" y2="168" stroke="#FF4C4C" stroke-dasharray="4 4" />
	<line x1="410" y1="100" x2="410" y2="168" stroke="#FF4C4C" stroke-dasharray="4 4" />
	<rect x="186" y="168" width="128" height="42" rx="2" fill="none" stroke="#FF4C4C" />
	<text x="250" y="186" font-size="11" text-anchor="middle" font-family="monospace" fill="#FF4C4C">snapshot a1f</text>
	<text x="250" y="201" font-size="9" text-anchor="middle" font-family="monospace" fill="#FF4C4C"
		fill-opacity="0.75">before rebase</text>

	<rect x="346" y="168" width="128" height="42" rx="2" fill="none" stroke="#FF4C4C" />
	<text x="410" y="186" font-size="11" text-anchor="middle" font-family="monospace" fill="#FF4C4C">snapshot 9c2</text>
	<text x="410" y="201" font-size="9" text-anchor="middle" font-family="monospace" fill="#FF4C4C"
		fill-opacity="0.75">before reset --hard</text>

	<!-- the reset, and the way back -->
	<path d="M 570 118 C 520 150, 470 150, 420 122" fill="none" stroke="currentColor"
		stroke-opacity="0.7" marker-end="url(#st-arrow)" />
	<text x="496" y="152" font-size="10" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.6">reset --hard</text>

	<path d="M 410 210 C 410 244, 560 244, 596 214" fill="none" stroke="#FF4C4C"
		marker-end="url(#st-arrow-live)" />
	<text x="500" y="258" font-size="10" text-anchor="middle" font-family="monospace" fill="#FF4C4C">torii snapshot restore 9c2</text>

	<!-- the invariant -->
	<line x1="20" y1="278" x2="700" y2="278" stroke="currentColor" stroke-opacity="0.25" />
	<text x="20" y="296" font-size="11" font-family="monospace" fill="currentColor"
		fill-opacity="0.65">snapshots live in .git/torii/snapshots · never committed · never pushed</text>
</svg>
`,"scanner-gate":`<svg viewBox="0 0 720 320" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="Staged files pass through the secret scanner before torii save writes a commit object. Files ending in example, sample or template skip the gate. A match aborts the commit and prints the file and line, so nothing enters history; passing the gate writes the commit. The same patterns can be run over the entire history with torii scan --history.">
	<defs>
		<marker id="sg-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
		<marker id="sg-arrow-stop" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="#FF4C4C" />
		</marker>
	</defs>

	<!-- staged -->
	<rect x="20" y="112" width="132" height="56" rx="2" fill="none" stroke="currentColor" />
	<text x="86" y="136" font-size="12" text-anchor="middle" fill="currentColor">staged files</text>
	<text x="86" y="154" font-size="10" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.6">the index</text>

	<line x1="152" y1="140" x2="212" y2="140" stroke="currentColor" marker-end="url(#sg-arrow)" />

	<!-- the gate -->
	<rect x="218" y="86" width="188" height="108" rx="2" fill="none" stroke="#FF4C4C" />
	<text x="312" y="110" font-size="12" text-anchor="middle" font-family="monospace" fill="#FF4C4C">scanner</text>
	<text x="312" y="130" font-size="10" text-anchor="middle" font-family="monospace" fill="#FF4C4C"
		fill-opacity="0.8">AKIA… ghp_… glpat- sk_live</text>
	<text x="312" y="146" font-size="10" text-anchor="middle" font-family="monospace" fill="#FF4C4C"
		fill-opacity="0.8">PEM blocks · JWTs</text>
	<text x="312" y="162" font-size="10" text-anchor="middle" font-family="monospace" fill="#FF4C4C"
		fill-opacity="0.8">user:pass@host</text>
	<text x="312" y="182" font-size="10" text-anchor="middle" font-family="monospace" fill="#FF4C4C"
		fill-opacity="0.6">+ .toriignore [secrets]</text>

	<!-- the skip path -->
	<path d="M 86 112 C 86 44, 470 44, 494 96" fill="none" stroke="currentColor"
		stroke-opacity="0.45" stroke-dasharray="5 5" marker-end="url(#sg-arrow)" />
	<text x="300" y="38" font-size="10" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.55">*.example · *.sample · *.template skip the gate</text>

	<!-- clean -->
	<path d="M 406 122 L 490 110" fill="none" stroke="currentColor" marker-end="url(#sg-arrow)" />
	<rect x="496" y="86" width="200" height="52" rx="2" fill="none" stroke="currentColor" />
	<text x="596" y="108" font-size="12" text-anchor="middle" fill="currentColor">commit written</text>
	<text x="596" y="126" font-size="10" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.6">object enters history</text>

	<!-- finding -->
	<path d="M 406 160 L 490 196" fill="none" stroke="#FF4C4C" marker-end="url(#sg-arrow-stop)" />
	<rect x="496" y="170" width="200" height="66" rx="2" fill="none" stroke="#FF4C4C" />
	<text x="596" y="192" font-size="12" text-anchor="middle" fill="#FF4C4C">commit aborted</text>
	<text x="596" y="210" font-size="10" text-anchor="middle" font-family="monospace" fill="#FF4C4C"
		fill-opacity="0.8">file and line printed</text>
	<text x="596" y="226" font-size="10" text-anchor="middle" font-family="monospace" fill="#FF4C4C"
		fill-opacity="0.65">override with --yes</text>

	<!-- history sweep -->
	<line x1="20" y1="272" x2="700" y2="272" stroke="currentColor" stroke-opacity="0.25" />
	<text x="20" y="292" font-size="11" font-family="monospace" fill="currentColor"
		fill-opacity="0.65">torii scan --history runs the same patterns over every commit already written</text>
	<text x="20" y="310" font-size="11" font-family="monospace" fill="currentColor"
		fill-opacity="0.45">torii history replace-text --redact-secrets rewrites what it finds</text>
</svg>
`,"what-is-torii":`<svg viewBox="0 0 720 320" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="The torii binary presents a CLI and a TUI over one domain layer, torii-core, which holds the VCS operations, the platform clients and the config and auth. Below it libgit2 is vendored with its HTTPS and SSH support compiled out, and the transports are pure Rust instead: rustls for HTTPS and russh for SSH. That is why building needs only a C compiler, with no perl, openssl-dev, libssh2-dev or pkg-config.">
	<defs>
		<marker id="wt-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
	</defs>

	<!-- surfaces -->
	<rect x="60" y="24" width="180" height="46" rx="2" fill="none" stroke="#FF4C4C" />
	<text x="150" y="46" font-size="12" text-anchor="middle" font-family="monospace" fill="#FF4C4C">torii &lt;command&gt;</text>
	<text x="150" y="62" font-size="10" text-anchor="middle" font-family="monospace" fill="#FF4C4C"
		fill-opacity="0.75">44 commands</text>

	<rect x="280" y="24" width="180" height="46" rx="2" fill="none" stroke="#FF4C4C" />
	<text x="370" y="46" font-size="12" text-anchor="middle" font-family="monospace" fill="#FF4C4C">torii tui</text>
	<text x="370" y="62" font-size="10" text-anchor="middle" font-family="monospace" fill="#FF4C4C"
		fill-opacity="0.75">17 views</text>

	<line x1="150" y1="70" x2="150" y2="100" stroke="currentColor" marker-end="url(#wt-arrow)" />
	<line x1="370" y1="70" x2="370" y2="100" stroke="currentColor" marker-end="url(#wt-arrow)" />

	<!-- the domain layer -->
	<rect x="60" y="106" width="400" height="72" rx="2" fill="none" stroke="currentColor" />
	<text x="260" y="130" font-size="12" text-anchor="middle" font-family="monospace"
		fill="currentColor">torii-core</text>
	<text x="260" y="150" font-size="10" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.6">vcs · platforms · workspace · config · auth</text>
	<text x="260" y="168" font-size="10" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.45">one library, both surfaces</text>

	<!-- platform clients to the side -->
	<line x1="460" y1="142" x2="502" y2="142" stroke="currentColor" marker-end="url(#wt-arrow)" />
	<rect x="508" y="106" width="188" height="72" rx="2" fill="none" stroke="currentColor"
		stroke-opacity="0.6" />
	<text x="602" y="130" font-size="11" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.8">7 platform clients</text>
	<text x="602" y="148" font-size="10" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.55">github gitlab gitea bitbucket</text>
	<text x="602" y="164" font-size="10" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.55">sourcehut radicle azure</text>

	<line x1="260" y1="178" x2="260" y2="208" stroke="currentColor" marker-end="url(#wt-arrow)" />

	<!-- libgit2 with the holes, and what fills them -->
	<rect x="60" y="214" width="230" height="66" rx="2" fill="none" stroke="currentColor" />
	<text x="175" y="238" font-size="11" text-anchor="middle" font-family="monospace"
		fill="currentColor">libgit2 (vendored)</text>
	<text x="175" y="256" font-size="10" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.55">GIT_HTTPS=0 GIT_SSH=0</text>
	<text x="175" y="272" font-size="10" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.4">objects, refs, index</text>

	<rect x="310" y="214" width="230" height="66" rx="2" fill="none" stroke="#FF4C4C" />
	<text x="425" y="238" font-size="11" text-anchor="middle" font-family="monospace" fill="#FF4C4C">pure-Rust transports</text>
	<text x="425" y="256" font-size="10" text-anchor="middle" font-family="monospace" fill="#FF4C4C"
		fill-opacity="0.8">rustls (https) · russh (ssh)</text>
	<text x="425" y="272" font-size="10" text-anchor="middle" font-family="monospace" fill="#FF4C4C"
		fill-opacity="0.6">since 0.6.0</text>

	<!-- the consequence -->
	<text x="560" y="240" font-size="10" font-family="monospace" fill="currentColor"
		fill-opacity="0.65">build needs a C compiler</text>
	<text x="560" y="256" font-size="10" font-family="monospace" fill="currentColor"
		fill-opacity="0.45">no perl · no openssl-dev</text>
	<text x="560" y="272" font-size="10" font-family="monospace" fill="currentColor"
		fill-opacity="0.45">no libssh2-dev · no pkg-config</text>

	<line x1="60" y1="300" x2="700" y2="300" stroke="currentColor" stroke-opacity="0.25" />
	<text x="60" y="318" font-size="11" font-family="monospace" fill="currentColor"
		fill-opacity="0.6">one binary · MIT OR Apache-2.0</text>
</svg>
`,"workspace-vs-worktree":`<svg viewBox="0 0 720 320" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="Two different things that both look like more than one checkout. A workspace is one command sent to many repositories, each with its own history. A worktree is one repository with several directories checked out at once, all sharing a single object database.">
	<defs>
		<marker id="ww-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
		<marker id="ww-arrow-live" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="#FF4C4C" />
		</marker>
	</defs>

	<text x="20" y="26" font-size="12" font-family="monospace" fill="#FF4C4C">workspace</text>
	<text x="20" y="44" font-size="10" font-family="monospace" fill="currentColor" fill-opacity="0.6">one command, many repositories</text>

	<rect x="20" y="60" width="150" height="40" rx="2" fill="none" stroke="#FF4C4C" />
	<text x="95" y="85" font-size="11" text-anchor="middle" font-family="monospace" fill="#FF4C4C">workspace sync</text>

	<path d="M 170 80 C 200 80, 205 74, 236 74" fill="none" stroke="currentColor" marker-end="url(#ww-arrow)" />
	<path d="M 170 80 L 236 104" fill="none" stroke="currentColor" marker-end="url(#ww-arrow)" />
	<path d="M 170 80 C 200 80, 205 134, 236 134" fill="none" stroke="currentColor" marker-end="url(#ww-arrow)" />

	<rect x="242" y="58" width="190" height="32" rx="2" fill="none" stroke="currentColor" />
	<text x="256" y="79" font-size="11" font-family="monospace" fill="currentColor">~/repos/api</text>
	<rect x="242" y="96" width="190" height="32" rx="2" fill="none" stroke="currentColor" />
	<text x="256" y="117" font-size="11" font-family="monospace" fill="currentColor">~/repos/worker</text>
	<rect x="242" y="134" width="190" height="32" rx="2" fill="none" stroke="currentColor" />
	<text x="256" y="155" font-size="11" font-family="monospace" fill="currentColor">~/repos/frontend</text>

	<text x="450" y="79" font-size="10" font-family="monospace" fill="currentColor" fill-opacity="0.5">own .git</text>
	<text x="450" y="117" font-size="10" font-family="monospace" fill="currentColor" fill-opacity="0.5">own .git</text>
	<text x="450" y="155" font-size="10" font-family="monospace" fill="currentColor" fill-opacity="0.5">own .git</text>
	<text x="450" y="196" font-size="10" font-family="monospace" fill="currentColor" fill-opacity="0.45">three histories, unrelated</text>

	<line x1="20" y1="212" x2="700" y2="212" stroke="currentColor" stroke-opacity="0.25" />

	<text x="20" y="238" font-size="12" font-family="monospace" fill="#FF4C4C">worktree</text>
	<text x="20" y="256" font-size="10" font-family="monospace" fill="currentColor" fill-opacity="0.6">one repository, many checkouts</text>

	<rect x="242" y="228" width="190" height="32" rx="2" fill="none" stroke="currentColor" />
	<text x="256" y="249" font-size="11" font-family="monospace" fill="currentColor">~/api          main</text>
	<rect x="242" y="266" width="190" height="32" rx="2" fill="none" stroke="currentColor" />
	<text x="256" y="287" font-size="11" font-family="monospace" fill="currentColor">~/api-hotfix   0.7</text>

	<path d="M 242 244 L 180 244" fill="none" stroke="#FF4C4C" marker-end="url(#ww-arrow-live)" />
	<path d="M 242 282 C 200 282, 200 252, 180 248" fill="none" stroke="#FF4C4C" marker-end="url(#ww-arrow-live)" />

	<rect x="20" y="228" width="155" height="70" rx="2" fill="none" stroke="#FF4C4C" />
	<text x="97" y="256" font-size="11" text-anchor="middle" font-family="monospace" fill="#FF4C4C">one .git</text>
	<text x="97" y="274" font-size="10" text-anchor="middle" font-family="monospace" fill="#FF4C4C" fill-opacity="0.75">objects shared</text>
	<text x="97" y="290" font-size="10" text-anchor="middle" font-family="monospace" fill="#FF4C4C" fill-opacity="0.55">one history</text>

	<text x="450" y="249" font-size="10" font-family="monospace" fill="currentColor" fill-opacity="0.5">work in progress</text>
	<text x="450" y="287" font-size="10" font-family="monospace" fill="currentColor" fill-opacity="0.5">the hot-fix, undisturbed</text>
</svg>
`,"config-resolution":`<svg viewBox="0 0 720 260" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="How a setting is resolved: the repository's local torii config wins over the global torii config, which wins over git's own configuration. A hard error is raised rather than falling back to an invented identity. Platform tokens live apart, in auth.toml with mode 600, and an environment variable overrides them for a single process.">
	<defs>
		<marker id="cr-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
	</defs>

	<text x="20" y="26" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.6">torii config get user.email</text>

	<rect x="20" y="44" width="200" height="46" rx="2" fill="none" stroke="#FF4C4C" />
	<text x="34" y="66" font-size="11" font-family="monospace" fill="#FF4C4C">.torii/config</text>
	<text x="34" y="82" font-size="10" font-family="monospace" fill="#FF4C4C" fill-opacity="0.75">--local · this repository</text>

	<line x1="120" y1="90" x2="120" y2="112" stroke="currentColor" marker-end="url(#cr-arrow)" />
	<text x="132" y="106" font-size="10" font-family="monospace" fill="currentColor" fill-opacity="0.5">not set</text>

	<rect x="20" y="118" width="200" height="46" rx="2" fill="none" stroke="currentColor" />
	<text x="34" y="140" font-size="11" font-family="monospace" fill="currentColor">~/.config/torii</text>
	<text x="34" y="156" font-size="10" font-family="monospace" fill="currentColor" fill-opacity="0.6">global</text>

	<line x1="120" y1="164" x2="120" y2="186" stroke="currentColor" marker-end="url(#cr-arrow)" />
	<text x="132" y="180" font-size="10" font-family="monospace" fill="currentColor" fill-opacity="0.5">not set</text>

	<rect x="20" y="192" width="200" height="46" rx="2" fill="none" stroke="currentColor" />
	<text x="34" y="214" font-size="11" font-family="monospace" fill="currentColor">git config</text>
	<text x="34" y="230" font-size="10" font-family="monospace" fill="currentColor" fill-opacity="0.6">local, then global</text>

	<line x1="220" y1="215" x2="286" y2="215" stroke="currentColor" marker-end="url(#cr-arrow)" />
	<rect x="292" y="192" width="210" height="46" rx="2" fill="none" stroke="#FF4C4C" stroke-dasharray="5 5" />
	<text x="397" y="214" font-size="11" text-anchor="middle" font-family="monospace" fill="#FF4C4C">error, not a default</text>
	<text x="397" y="230" font-size="10" text-anchor="middle" font-family="monospace" fill="#FF4C4C" fill-opacity="0.7">no "Torii User" fallback</text>

	<line x1="540" y1="30" x2="540" y2="250" stroke="currentColor" stroke-opacity="0.25" />

	<text x="562" y="26" font-size="11" font-family="monospace" fill="#FF4C4C">tokens live apart</text>
	<rect x="562" y="44" width="140" height="60" rx="2" fill="none" stroke="currentColor" />
	<text x="574" y="66" font-size="10" font-family="monospace" fill="currentColor">auth.toml</text>
	<text x="574" y="82" font-size="10" font-family="monospace" fill="currentColor" fill-opacity="0.6">mode 600</text>
	<text x="574" y="98" font-size="10" font-family="monospace" fill="currentColor" fill-opacity="0.6">one per platform</text>

	<line x1="632" y1="104" x2="632" y2="126" stroke="currentColor" marker-end="url(#cr-arrow)" />
	<rect x="562" y="132" width="140" height="46" rx="2" fill="none" stroke="#FF4C4C" />
	<text x="574" y="154" font-size="10" font-family="monospace" fill="#FF4C4C">GITHUB_TOKEN=…</text>
	<text x="574" y="170" font-size="10" font-family="monospace" fill="#FF4C4C" fill-opacity="0.7">wins, for one process</text>
	<text x="562" y="202" font-size="10" font-family="monospace" fill="currentColor" fill-opacity="0.45">which is what CI should use</text>
</svg>
`,"ci-drilldown":`<svg viewBox="0 0 720 250" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="The CI commands drill down: a pipeline holds jobs, a job holds a log and artifacts, and a release holds notes and assets. Each level is a command, and the remote flag chooses which platform of a mirrored repository is being addressed.">
	<defs>
		<marker id="cd-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
	</defs>

	<rect x="20" y="60" width="170" height="56" rx="2" fill="none" stroke="#FF4C4C" />
	<text x="34" y="83" font-size="11" font-family="monospace" fill="#FF4C4C">torii pipeline list</text>
	<text x="34" y="101" font-size="10" font-family="monospace" fill="#FF4C4C" fill-opacity="0.7">a whole CI run</text>

	<line x1="190" y1="88" x2="240" y2="88" stroke="currentColor" marker-end="url(#cd-arrow)" />
	<text x="215" y="78" font-size="9" text-anchor="middle" font-family="monospace" fill="currentColor" fill-opacity="0.5">--pipeline</text>

	<rect x="246" y="60" width="170" height="56" rx="2" fill="none" stroke="#FF4C4C" />
	<text x="260" y="83" font-size="11" font-family="monospace" fill="#FF4C4C">torii job list</text>
	<text x="260" y="101" font-size="10" font-family="monospace" fill="#FF4C4C" fill-opacity="0.7">the steps inside it</text>

	<line x1="416" y1="88" x2="466" y2="88" stroke="currentColor" marker-end="url(#cd-arrow)" />

	<rect x="472" y="46" width="228" height="40" rx="2" fill="none" stroke="currentColor" />
	<text x="486" y="71" font-size="11" font-family="monospace" fill="currentColor">torii job log &lt;id&gt; --tail 50</text>
	<rect x="472" y="92" width="228" height="40" rx="2" fill="none" stroke="currentColor" />
	<text x="486" y="117" font-size="11" font-family="monospace" fill="currentColor">torii job artifacts &lt;id&gt;</text>

	<rect x="20" y="150" width="170" height="40" rx="2" fill="none" stroke="currentColor" />
	<text x="34" y="175" font-size="11" font-family="monospace" fill="currentColor">torii release list</text>
	<rect x="246" y="150" width="170" height="40" rx="2" fill="none" stroke="currentColor" />
	<text x="260" y="175" font-size="11" font-family="monospace" fill="currentColor">torii package list</text>
	<text x="440" y="175" font-size="10" font-family="monospace" fill="currentColor" fill-opacity="0.5">notes and assets · the binary registry</text>

	<line x1="20" y1="212" x2="700" y2="212" stroke="currentColor" stroke-opacity="0.25" />
	<text x="20" y="234" font-size="10" font-family="monospace" fill="currentColor" fill-opacity="0.65">--remote NAME picks which platform of a mirrored repository answers · each has its own token</text>
</svg>
`,"rewrite-pipeline":`<svg viewBox="0 0 720 250" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="What every history rewrite does, in order: refuse to start on a dirty tree, take a safety snapshot, walk and rewrite the commits preserving author and committer dates, then move the refs and the working tree. GPG signatures do not survive the rewrite, and the push that follows has to be forced.">
	<defs>
		<marker id="rp-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
		<marker id="rp-arrow-live" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="#FF4C4C" />
		</marker>
	</defs>

	<rect x="16" y="56" width="128" height="46" rx="2" fill="none" stroke="currentColor" />
	<text x="80" y="79" font-size="10" text-anchor="middle" font-family="monospace" fill="currentColor">pre-flight</text>
	<text x="80" y="94" font-size="9" text-anchor="middle" font-family="monospace" fill="currentColor" fill-opacity="0.55">dirty tree? stop</text>

	<line x1="144" y1="79" x2="174" y2="79" stroke="currentColor" marker-end="url(#rp-arrow)" />

	<rect x="180" y="56" width="128" height="46" rx="2" fill="none" stroke="#FF4C4C" />
	<text x="244" y="79" font-size="10" text-anchor="middle" font-family="monospace" fill="#FF4C4C">snapshot</text>
	<text x="244" y="94" font-size="9" text-anchor="middle" font-family="monospace" fill="#FF4C4C" fill-opacity="0.75">taken by default</text>

	<line x1="308" y1="79" x2="338" y2="79" stroke="currentColor" marker-end="url(#rp-arrow)" />

	<rect x="344" y="56" width="150" height="46" rx="2" fill="none" stroke="currentColor" />
	<text x="419" y="79" font-size="10" text-anchor="middle" font-family="monospace" fill="currentColor">rewrite the tree</text>
	<text x="419" y="94" font-size="9" text-anchor="middle" font-family="monospace" fill="currentColor" fill-opacity="0.55">dates preserved</text>

	<line x1="494" y1="79" x2="524" y2="79" stroke="currentColor" marker-end="url(#rp-arrow)" />

	<rect x="530" y="56" width="170" height="46" rx="2" fill="none" stroke="currentColor" />
	<text x="615" y="79" font-size="10" text-anchor="middle" font-family="monospace" fill="currentColor">refs and working tree</text>
	<text x="615" y="94" font-size="9" text-anchor="middle" font-family="monospace" fill="currentColor" fill-opacity="0.55">moved to the new history</text>

	<path d="M 244 102 C 244 140, 244 140, 244 150" fill="none" stroke="#FF4C4C" stroke-dasharray="4 4" />
	<rect x="150" y="150" width="188" height="40" rx="2" fill="none" stroke="#FF4C4C" />
	<text x="244" y="175" font-size="10" text-anchor="middle" font-family="monospace" fill="#FF4C4C">torii snapshot restore &lt;id&gt;</text>
	<path d="M 338 170 C 420 170, 560 150, 610 106" fill="none" stroke="#FF4C4C" marker-end="url(#rp-arrow-live)" />
	<text x="470" y="192" font-size="9" text-anchor="middle" font-family="monospace" fill="#FF4C4C" fill-opacity="0.7">if the result is wrong</text>

	<line x1="16" y1="212" x2="700" y2="212" stroke="currentColor" stroke-opacity="0.25" />
	<text x="16" y="232" font-size="10" font-family="monospace" fill="currentColor" fill-opacity="0.65">signatures do not survive a rewrite (re-sign with torii sign) · the push that follows is a force push</text>
</svg>
`,"platform-routing":`<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="A remote URL is matched against the known hosts and routed to one of seven platform clients. The gitea client serves Gitea, Codeberg and Forgejo because their APIs are identical. Each client answers the same five questions — pull requests, issues, pipelines, releases, packages — and returns an explicit not-native error where the platform has no such concept, rather than pretending.">
	<defs>
		<marker id="pr-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
	</defs>

	<rect x="16" y="30" width="184" height="46" rx="2" fill="none" stroke="#FF4C4C" />
	<text x="30" y="52" font-size="10" font-family="monospace" fill="#FF4C4C">git remote -v</text>
	<text x="30" y="68" font-size="9" font-family="monospace" fill="#FF4C4C" fill-opacity="0.75">git@gitlab.com:paskidev/…</text>

	<line x1="200" y1="53" x2="242" y2="53" stroke="currentColor" marker-end="url(#pr-arrow)" />
	<rect x="248" y="30" width="150" height="46" rx="2" fill="none" stroke="currentColor" />
	<text x="323" y="52" font-size="10" text-anchor="middle" font-family="monospace" fill="currentColor">host detection</text>
	<text x="323" y="68" font-size="9" text-anchor="middle" font-family="monospace" fill="currentColor" fill-opacity="0.55">+ platforms.toml</text>

	<path d="M 398 53 C 430 53, 430 104, 462 104" fill="none" stroke="currentColor" marker-end="url(#pr-arrow)" />

	<rect x="468" y="88" width="234" height="32" rx="2" fill="none" stroke="#FF4C4C" />
	<text x="482" y="109" font-size="10" font-family="monospace" fill="#FF4C4C">gitea → Gitea · Codeberg · Forgejo</text>

	<rect x="468" y="126" width="234" height="26" rx="2" fill="none" stroke="currentColor" stroke-opacity="0.7" />
	<text x="482" y="144" font-size="10" font-family="monospace" fill="currentColor" fill-opacity="0.8">github · gitlab · bitbucket</text>
	<rect x="468" y="158" width="234" height="26" rx="2" fill="none" stroke="currentColor" stroke-opacity="0.7" />
	<text x="482" y="176" font-size="10" font-family="monospace" fill="currentColor" fill-opacity="0.8">sourcehut · radicle · azure</text>

	<text x="16" y="120" font-size="10" font-family="monospace" fill="currentColor" fill-opacity="0.6">every client answers the same five:</text>
	<text x="16" y="140" font-size="10" font-family="monospace" fill="currentColor">pr · issue · pipeline · release · package</text>

	<line x1="16" y1="206" x2="700" y2="206" stroke="currentColor" stroke-opacity="0.25" />
	<text x="16" y="228" font-size="10" font-family="monospace" fill="currentColor" fill-opacity="0.65">where a platform has no such concept, the answer is an explicit error, not a pretence:</text>
	<text x="16" y="248" font-size="10" font-family="monospace" fill="currentColor" fill-opacity="0.5">bitbucket has no release object · radicle has no CI · sourcehut takes patches by email</text>
	<text x="16" y="272" font-size="10" font-family="monospace" fill="#FF4C4C" fill-opacity="0.8">--remote NAME picks which one answers when the repository is mirrored</text>
</svg>
`,"crate-split":`<svg viewBox="0 0 720 280" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="The workspace split in 0.10: the domain layer moved out of the binary into its own crate, so the CLI, the TUI and any future consumer depend on the same library rather than on each other. The test count went from 97 to 282 in the same release.">
	<defs>
		<marker id="cs-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
	</defs>

	<text x="16" y="26" font-size="10" font-family="monospace" fill="currentColor" fill-opacity="0.6">before 0.10</text>
	<rect x="16" y="40" width="200" height="86" rx="2" fill="none" stroke="currentColor" stroke-opacity="0.55" stroke-dasharray="5 5" />
	<text x="116" y="72" font-size="11" text-anchor="middle" font-family="monospace" fill="currentColor" fill-opacity="0.7">one crate</text>
	<text x="116" y="92" font-size="9" text-anchor="middle" font-family="monospace" fill="currentColor" fill-opacity="0.5">cli.rs at 6.6k lines</text>
	<text x="116" y="110" font-size="9" text-anchor="middle" font-family="monospace" fill="currentColor" fill-opacity="0.5">97 tests</text>

	<line x1="216" y1="83" x2="258" y2="83" stroke="currentColor" marker-end="url(#cs-arrow)" />

	<text x="270" y="26" font-size="10" font-family="monospace" fill="#FF4C4C">0.10 onwards</text>

	<rect x="270" y="40" width="150" height="40" rx="2" fill="none" stroke="#FF4C4C" />
	<text x="345" y="65" font-size="10" text-anchor="middle" font-family="monospace" fill="#FF4C4C">torii (binary)</text>
	<rect x="440" y="40" width="150" height="40" rx="2" fill="none" stroke="#FF4C4C" />
	<text x="515" y="65" font-size="10" text-anchor="middle" font-family="monospace" fill="#FF4C4C">torii tui</text>
	<rect x="610" y="40" width="92" height="40" rx="2" fill="none" stroke="currentColor" stroke-opacity="0.6" stroke-dasharray="4 4" />
	<text x="656" y="65" font-size="9" text-anchor="middle" font-family="monospace" fill="currentColor" fill-opacity="0.6">next one</text>

	<line x1="345" y1="80" x2="345" y2="112" stroke="currentColor" marker-end="url(#cs-arrow)" />
	<line x1="515" y1="80" x2="480" y2="112" stroke="currentColor" marker-end="url(#cs-arrow)" />
	<line x1="656" y1="80" x2="560" y2="112" stroke="currentColor" stroke-opacity="0.5" marker-end="url(#cs-arrow)" />

	<rect x="270" y="118" width="432" height="60" rx="2" fill="none" stroke="currentColor" />
	<text x="486" y="142" font-size="11" text-anchor="middle" font-family="monospace" fill="currentColor">torii-core — the domain layer</text>
	<text x="486" y="162" font-size="9" text-anchor="middle" font-family="monospace" fill="currentColor" fill-opacity="0.6">vcs · platforms · workspace · config · auth</text>

	<line x1="16" y1="206" x2="700" y2="206" stroke="currentColor" stroke-opacity="0.25" />
	<text x="16" y="228" font-size="10" font-family="monospace" fill="#FF4C4C">97 → 282 tests in the same release</text>
	<text x="16" y="248" font-size="10" font-family="monospace" fill="currentColor" fill-opacity="0.55">a surface you can call is a surface you can test without spawning a process</text>
</svg>
`,"amend-dates":`<svg viewBox="0 0 720 260" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="Before 0.11, amending a commit collapsed its author date to the moment of the amend, so a history that took three months looked as if it had been written in one afternoon. From 0.11 the author date is preserved and only the committer date moves, matching git's own behaviour.">
	<defs>
		<marker id="ad-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
	</defs>

	<text x="16" y="26" font-size="10" font-family="monospace" fill="currentColor" fill-opacity="0.6">before 0.11 — torii save --amend</text>

	<line x1="16" y1="70" x2="440" y2="70" stroke="currentColor" stroke-opacity="0.6" />
	<circle cx="70" cy="70" r="5" fill="none" stroke="currentColor" stroke-opacity="0.6" />
	<circle cx="180" cy="70" r="5" fill="none" stroke="currentColor" stroke-opacity="0.6" />
	<circle cx="290" cy="70" r="5" fill="none" stroke="currentColor" stroke-opacity="0.6" />
	<text x="70" y="58" font-size="9" text-anchor="middle" font-family="monospace" fill="currentColor" fill-opacity="0.5">march</text>
	<text x="180" y="58" font-size="9" text-anchor="middle" font-family="monospace" fill="currentColor" fill-opacity="0.5">april</text>
	<text x="290" y="58" font-size="9" text-anchor="middle" font-family="monospace" fill="currentColor" fill-opacity="0.5">may</text>

	<path d="M 70 82 C 120 118, 380 118, 430 92" fill="none" stroke="#FF4C4C" marker-end="url(#ad-arrow)" />
	<path d="M 180 82 C 220 112, 380 112, 430 92" fill="none" stroke="#FF4C4C" />
	<path d="M 290 82 C 320 106, 390 106, 430 92" fill="none" stroke="#FF4C4C" />
	<circle cx="440" cy="88" r="6" fill="none" stroke="#FF4C4C" />
	<text x="470" y="92" font-size="10" font-family="monospace" fill="#FF4C4C">all "30 seconds ago"</text>
	<text x="470" y="108" font-size="9" font-family="monospace" fill="#FF4C4C" fill-opacity="0.7">three months, flattened</text>

	<line x1="16" y1="140" x2="700" y2="140" stroke="currentColor" stroke-opacity="0.25" />

	<text x="16" y="166" font-size="10" font-family="monospace" fill="#FF4C4C">0.11 onwards</text>
	<line x1="16" y1="210" x2="440" y2="210" stroke="currentColor" />
	<circle cx="70" cy="210" r="5" fill="none" stroke="currentColor" />
	<circle cx="180" cy="210" r="5" fill="none" stroke="currentColor" />
	<circle cx="290" cy="210" r="5" fill="none" stroke="currentColor" />
	<text x="70" y="198" font-size="9" text-anchor="middle" font-family="monospace" fill="currentColor" fill-opacity="0.55">march</text>
	<text x="180" y="198" font-size="9" text-anchor="middle" font-family="monospace" fill="currentColor" fill-opacity="0.55">april</text>
	<text x="290" y="198" font-size="9" text-anchor="middle" font-family="monospace" fill="currentColor" fill-opacity="0.55">may</text>
	<text x="470" y="206" font-size="10" font-family="monospace" fill="currentColor">author date preserved</text>
	<text x="470" y="222" font-size="9" font-family="monospace" fill="currentColor" fill-opacity="0.6">only the committer date moves</text>
	<text x="16" y="244" font-size="9" font-family="monospace" fill="currentColor" fill-opacity="0.5">GIT_AUTHOR_DATE and GIT_COMMITTER_DATE are honoured · --keep-date pins both</text>
</svg>
`};function t(t){return e[t]??null}export{t};