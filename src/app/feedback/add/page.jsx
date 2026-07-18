import FeedbackFrom from '@/components/forms/FeedbackFrom';
import React from 'react';

const AddFeedback = () => {
    return (
        <div>
            <h2 className='text-2xl font-semibold'>Your feedback type here..:</h2>
            <FeedbackFrom></FeedbackFrom>
        </div>
    );
};

export default AddFeedback;