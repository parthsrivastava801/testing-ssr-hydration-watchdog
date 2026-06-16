"use client";

interface TimeDisplayProps {
  currentTime: string;
}

export function TimeDisplay({ currentTime }: TimeDisplayProps) {
  return <strong>{currentTime}</strong>;
}
