import React from 'react';
import CreateDealForm from '../../components/deals/CreateDealForm';

const PostDeal = () => {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header Section */}
      <div className="bg-white px-6 py-8 shadow-sm border-b rounded-b-[40px]">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight">
          Create a <span className="text-orange-500">Deal</span>
        </h1>
        <p className="text-gray-500 text-sm mt-1 font-medium">
          Boost your sales in 30 seconds 🚀
        </p>
      </div>

      {/* The Form Component you see in your screenshot */}
      <div className="mt-6 px-4">
        <CreateDealForm />
      </div>

      {/* Footer Hint */}
      <p className="text-center text-[10px] text-gray-400 mt-8 uppercase tracking-widest font-bold">
        DealJosh • Partner App v2.0
      </p>
    </div>
  );
};

export default PostDeal;