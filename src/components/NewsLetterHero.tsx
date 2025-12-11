
import React from "react";

const NewsletterHero: React.FC = () => {
    return (
        <div className="mb-16 px-4">
            <div className="max-w-2xl mx-auto">
                <p className="text-sm font-medium text-purple-600 mb-2 text-left sm:text-center">
                    Newsletters
                </p>
                <h1 className="text-3xl sm:text-4xl font-bold mb-4 text-left sm:text-center">
                    Stories and interviews
                </h1>
                <p className="text-gray-600 mb-6 max-w-xl text-left sm:text-center">
                    Subscribe to learn about new product features, the latest in
                    technology, solutions, and updates.
                </p>
                <form className="flex flex-col gap-4 sm:flex-row sm:justify-center sm:items-center">
                    <input
                        type="email"
                        placeholder="Enter your email"
                        className="border border-gray-300 px-4 py-2 rounded-md w-full sm:w-96"
                    />
                    <button
                        type="submit"
                        className="bg-purple-600 text-white px-6 py-2 rounded-md hover:bg-purple-700 transition w-[118px] h-[48px]"
                    >
                        Subscribe
                    </button>
                </form>
                <p className="text-sm text-gray-400 mt-2 text-left sm:text-center">
                    We care about your data in our{" "}
                    <a href="#" className="underline">
                        privacy policy
                    </a>
                </p>
            </div>
        </div>
    );
};

export default NewsletterHero;
