import {useCurrentFrame, useVideoConfig} from 'remotion';
// Global time in seconds (scenes read absolute time, like the MR kit).
export const useT = () => useCurrentFrame() / useVideoConfig().fps;
