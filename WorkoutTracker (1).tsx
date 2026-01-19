
import React, { useState, useEffect } from 'react';
import { WorkoutLog } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const WorkoutTracker: React.FC = () => {
  const [logs, setLogs] = useState<WorkoutLog[]>([]);
  const [exercise, setExercise] = useState('');
  const [sets, setSets] = useState('');
  const [reps, setReps] = useState('');
  const [weight, setWeight] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem('yraza3_workouts');
    if (stored) setLogs(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem('yraza3_workouts', JSON.stringify(logs));
  }, [logs]);

  const addLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!exercise || !sets || !reps || !weight) return;

    const newLog: WorkoutLog = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      exercise,
      sets: parseInt(sets),
      reps: parseInt(reps),
      weight: parseFloat(weight),
    };

    setLogs([newLog, ...logs]);
    setExercise('');
    setSets('');
    setReps('');
    setWeight('');
  };

  const deleteLog = (id: string) => {
    setLogs(logs.filter(l => l.id !== id));
  };

  