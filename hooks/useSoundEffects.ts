import { useCallback } from 'react';

export const useSoundEffects = () => {
    const playSound = useCallback((type: 'scan' | 'analyze' | 'success') => {
        // Create audio context only on user interaction
        const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
        if (!AudioContext) return;

        const ctx = new AudioContext();
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        const now = ctx.currentTime;

        if (type === 'analyze') {
            // "Magic Wand" / Scanning sound
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(400, now);
            oscillator.frequency.exponentialRampToValueAtTime(800, now + 0.1);
            oscillator.frequency.exponentialRampToValueAtTime(1200, now + 0.2);

            gainNode.gain.setValueAtTime(0.1, now);
            gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

            oscillator.start(now);
            oscillator.stop(now + 0.3);
        } else if (type === 'success') {
            // "Tada" / Success sound
            oscillator.type = 'triangle';

            // Arpeggio
            oscillator.frequency.setValueAtTime(523.25, now);       // C5
            oscillator.frequency.setValueAtTime(659.25, now + 0.1); // E5
            oscillator.frequency.setValueAtTime(783.99, now + 0.2); // G5
            oscillator.frequency.setValueAtTime(1046.50, now + 0.3); // C6

            gainNode.gain.setValueAtTime(0.1, now);
            gainNode.gain.linearRampToValueAtTime(0.1, now + 0.3);
            gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.8);

            oscillator.start(now);
            oscillator.stop(now + 0.8);
        } else if (type === 'scan') {
            // Low tech blip
            oscillator.type = 'square';
            oscillator.frequency.setValueAtTime(200, now);
            oscillator.frequency.exponentialRampToValueAtTime(100, now + 0.1);

            gainNode.gain.setValueAtTime(0.05, now);
            gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

            oscillator.start(now);
            oscillator.stop(now + 0.1);
        }
    }, []);

    return { playSound };
};
