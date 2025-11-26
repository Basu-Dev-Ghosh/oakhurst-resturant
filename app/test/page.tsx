export default function TestPage() {
  return (
    <div className="min-h-screen bg-neutral-50 p-8">
      {/* Test Typography */}
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-6xl font-bold text-dark">
          This is H1 - Should be HUGE and DARK
        </h1>

        <h2 className="text-5xl font-bold text-primary">
          This is H2 - Should be BIG and GOLD
        </h2>

        <p className="text-2xl text-neutral-700 leading-relaxed">
          This is a paragraph. It should be large (text-2xl), dark gray, and easy to read with good line spacing.
        </p>

        {/* Test Colors */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-primary p-8 rounded-xl">
            <p className="text-white font-bold">Primary Color</p>
          </div>
          <div className="bg-secondary p-8 rounded-xl">
            <p className="text-white font-bold">Secondary Color</p>
          </div>
          <div className="bg-dark p-8 rounded-xl">
            <p className="text-white font-bold">Dark Color</p>
          </div>
        </div>

        {/* Test Spacing */}
        <div className="bg-white p-12 rounded-2xl shadow-xl">
          <h3 className="text-3xl font-bold text-dark mb-6">Card with Proper Spacing</h3>
          <p className="text-lg text-neutral-700 mb-4">
            This card has padding: p-12 (3rem all around)
          </p>
          <p className="text-lg text-neutral-700">
            This text has margin-bottom: mb-4 (1rem)
          </p>
        </div>

        {/* Test Buttons */}
        <div className="flex gap-4">
          <button className="bg-primary text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-600 transition-all">
            Primary Button
          </button>
          <button className="bg-secondary text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-secondary-dark transition-all">
            Secondary Button
          </button>
        </div>
      </div>
    </div>
  );
}
