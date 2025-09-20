import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const JobContext = createContext();

export const JobProvider = ({ children }) => {
  const [jobs, setJobs] = useState([]);

  // ✅ Load jobs from AsyncStorage OR set Dummy Data
  const loadJobs = async () => {
    try {
      const storedJobs = await AsyncStorage.getItem('jobs');
      console.log('📦 Stored Jobs:', storedJobs);

      if (storedJobs) {
        setJobs(JSON.parse(storedJobs));
      } else {
        const dummyData = [
          { id: '1', title: 'Sewing Machine Repair', category: 'Sewing Machine Repair', details: 'Motor replacement needed', location: 'Mumbai', status: 'Pending' },
          { id: '2', title: 'Oil Lubrication', category: 'Maintenance', details: 'Routine checkup', location: 'Delhi', status: 'Pending' }
        ];
        setJobs(dummyData);
        await AsyncStorage.setItem('jobs', JSON.stringify(dummyData));
      }
    } catch (error) {
      console.error('❌ Error loading jobs:', error);
    }
  };

  // ✅ Update job status
  const updateJobStatus = async (jobId, newStatus) => {
    const updatedJobs = jobs.map(job =>
      job.id === jobId ? { ...job, status: newStatus } : job
    );
    setJobs(updatedJobs);
    await AsyncStorage.setItem('jobs', JSON.stringify(updatedJobs));
    console.log(`✅ Job ${jobId} updated to ${newStatus}`);
  };

  useEffect(() => {
    loadJobs();
  }, []);

  return (
    <JobContext.Provider value={{ jobs, updateJobStatus }}>
      {children}
    </JobContext.Provider>
  );
};

export const useJobs = () => useContext(JobContext);
