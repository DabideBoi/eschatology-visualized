import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="max-w-4xl mx-auto">
      {/* Hero Section */}
      <section className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-crimson-dark mb-4">
          Understanding End Times Theology
        </h1>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
          Explore the major Christian perspectives on eschatology through interactive 
          visualizations and clear explanations.
        </p>
      </section>

      {/* Introduction Card */}
      <section className="card mb-8">
        <h2 className="text-2xl font-bold text-crimson mb-4">What is Eschatology?</h2>
        <p className="text-gray-700 mb-4">
          <strong>Eschatology</strong> (from the Greek <em>eschatos</em> meaning &quot;last&quot; 
          and <em>logos</em> meaning &quot;study&quot;) is the branch of theology concerned with 
          the final events of history, or the ultimate destiny of humanity. It includes the 
          study of concepts such as death, the afterlife, heaven, hell, the Second Coming of 
          Christ, the resurrection of the dead, and the final judgment.
        </p>
        <p className="text-gray-700">
          Throughout church history, Christians have held various views on how to interpret 
          biblical prophecy and what the end times will look like. This site presents the 
          major perspectives to help you understand the different positions and their 
          biblical foundations.
        </p>
      </section>

      {/* Category Cards */}
      <section className="grid md:grid-cols-3 gap-6 mb-12">
        {/* Prophecy Card */}
        <Link href="/prophecy" className="card hover:shadow-xl transition-shadow group">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-royal/10 rounded-full flex items-center justify-center group-hover:bg-royal/20 transition-colors">
              <svg className="w-8 h-8 text-royal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-crimson mb-2">Prophecy Interpretation</h3>
            <p className="text-sm text-gray-600">
              Explore four major approaches to interpreting biblical prophecy: Idealist, 
              Futurist, Preterist, and Historicist views.
            </p>
          </div>
        </Link>

        {/* Millennium Card */}
        <Link href="/millennium" className="card hover:shadow-xl transition-shadow group">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-forest/10 rounded-full flex items-center justify-center group-hover:bg-forest/20 transition-colors">
              <svg className="w-8 h-8 text-forest" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-crimson mb-2">Millennial Kingdom</h3>
            <p className="text-sm text-gray-600">
              Understand the different views on Christ&apos;s thousand-year reign: Premillennialism, 
              Amillennialism, and Postmillennialism.
            </p>
          </div>
        </Link>

        {/* Rapture Card */}
        <Link href="/rapture" className="card hover:shadow-xl transition-shadow group">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-purple/10 rounded-full flex items-center justify-center group-hover:bg-purple/20 transition-colors">
              <svg className="w-8 h-8 text-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-crimson mb-2">Rapture & Second Coming</h3>
            <p className="text-sm text-gray-600">
              Compare perspectives on the timing of the rapture: Pre-tribulation, Mid-tribulation, 
              Post-tribulation, and Pre-wrath views.
            </p>
          </div>
        </Link>
      </section>

      {/* How to Use Section */}
      <section className="card">
        <h2 className="text-2xl font-bold text-crimson mb-4">How to Use This Site</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-bold text-lg mb-2">📖 Learn</h3>
            <p className="text-gray-700 text-sm">
              Each view is presented with its key beliefs, supporting arguments (PROs), 
              and common criticisms (CONs) to give you a balanced understanding.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-2">📊 Visualize</h3>
            <p className="text-gray-700 text-sm">
              Interactive timeline diagrams help you see how each view understands the 
              sequence of end-times events.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-2">⌨️ Navigate</h3>
            <p className="text-gray-700 text-sm">
              Use arrow keys to cycle through different views, or click the view selector 
              buttons to jump to a specific perspective.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-2">🔗 Share</h3>
            <p className="text-gray-700 text-sm">
              Each view has a unique URL, making it easy to share specific perspectives 
              with others for discussion.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
