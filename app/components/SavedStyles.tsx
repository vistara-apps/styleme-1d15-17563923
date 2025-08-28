
"use client";

export function SavedStyles() {
  const savedStyles = [
    { id: "1", name: "Classic Bob Try-On", date: "2024-01-15", image: "/saved/bob-result.jpg" },
    { id: "2", name: "Pixie Cut Preview", date: "2024-01-14", image: "/saved/pixie-result.jpg" },
  ];

  return (
    <div className="space-y-4">
      <div className="card">
        <h3 className="heading mb-4">Your Saved Styles</h3>
        {savedStyles.length === 0 ? (
          <div className="text-center py-8">
            <span className="text-4xl mb-4 block">📂</span>
            <p className="body text-text-secondary mb-2">No saved styles yet</p>
            <p className="caption text-text-secondary">
              Try on some hairstyles and save your favorites!
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {savedStyles.map((style) => (
              <div
                key={style.id}
                className="flex items-center space-x-3 p-3 bg-bg rounded-lg border border-gray-200"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg flex items-center justify-center">
                  <span className="text-lg">✂️</span>
                </div>
                <div className="flex-1">
                  <h4 className="caption font-semibold">{style.name}</h4>
                  <p className="text-xs text-text-secondary">{style.date}</p>
                </div>
                <div className="flex space-x-2">
                  <button className="p-2 text-primary hover:bg-primary/5 rounded-md transition-colors">
                    👁️
                  </button>
                  <button className="p-2 text-accent hover:bg-accent/5 rounded-md transition-colors">
                    📤
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="card">
        <h4 className="caption font-semibold mb-3">📊 Your Stats</h4>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-xl font-bold text-primary">12</div>
            <div className="text-xs text-text-secondary">Styles Tried</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold text-accent">$2.40</div>
            <div className="text-xs text-text-secondary">Total Spent</div>
          </div>
        </div>
      </div>
    </div>
  );
}
