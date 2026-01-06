#!/bin/bash

echo "🚀 Starting Somasekhar's Portfolio Application..."
echo "📱 Built with Ionic React"
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

echo "🌐 Starting development server..."
echo "🔗 Your portfolio will be available at: http://localhost:5173"
echo ""

# Start the development server
npm run dev
