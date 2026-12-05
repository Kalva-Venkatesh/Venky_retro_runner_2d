import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUp, ArrowDown, Zap, Hand } from 'lucide-react';

type TouchAction = 'left' | 'right' | 'jump' | 'crouch' | 'run' | 'wave';

interface TouchControlsProps {
  onInput: (action: TouchAction, isPressed: boolean) => void;
}

export const TouchControls: React.FC<TouchControlsProps> = ({ onInput }) => {
  const activePointers = useRef(new Map<number, TouchAction>());

  useEffect(() => {
    return () => {
      const activeActions = new Set(activePointers.current.values());
      activePointers.current.clear();
      activeActions.forEach((action) => onInput(action, false));
    };
  }, [onInput]);

  const press = (event: React.PointerEvent<HTMLButtonElement>, action: TouchAction) => {
    event.preventDefault();
    if (activePointers.current.has(event.pointerId)) return;

    const alreadyPressed = [...activePointers.current.values()].includes(action);
    activePointers.current.set(event.pointerId, action);
    event.currentTarget.setPointerCapture(event.pointerId);
    if (!alreadyPressed) onInput(action, true);
  };

  const release = (event: React.PointerEvent<HTMLButtonElement>) => {
    event.preventDefault();
    const action = activePointers.current.get(event.pointerId);
    if (!action) return;

    activePointers.current.delete(event.pointerId);
    if (![...activePointers.current.values()].includes(action)) {
      onInput(action, false);
    }
  };

  const bindPointer = (action: TouchAction) => ({
    onPointerDown: (event: React.PointerEvent<HTMLButtonElement>) => press(event, action),
    onPointerUp: release,
    onPointerCancel: release,
    onLostPointerCapture: release,
  });

  return (
    <div className="touch-controls absolute inset-x-0 pointer-events-none z-20 flex items-end justify-between select-none">
      <div className="touch-control-group flex items-center pointer-events-auto">
        <button
          {...bindPointer('left')}
          type="button"
          aria-label="Move Left"
          className="touch-control-button touch-control-direction"
        >
          <ArrowLeft />
        </button>
        <button
          {...bindPointer('right')}
          type="button"
          aria-label="Move Right"
          className="touch-control-button touch-control-direction"
        >
          <ArrowRight />
        </button>
        <button
          {...bindPointer('crouch')}
          type="button"
          aria-label="Crouch"
          className="touch-control-button touch-control-secondary"
        >
          <ArrowDown />
        </button>
      </div>

      <div className="touch-control-group flex items-center pointer-events-auto">
        <button
          {...bindPointer('wave')}
          type="button"
          aria-label="Wave Greeting"
          title="Wave Greeting (E)"
          className="touch-control-button touch-control-secondary touch-control-wave"
        >
          <Hand />
        </button>
        <button
          {...bindPointer('run')}
          type="button"
          aria-label="Sprint"
          title="Sprint (Shift)"
          className="touch-control-button touch-control-secondary touch-control-run"
        >
          <Zap />
        </button>
        <button
          {...bindPointer('jump')}
          type="button"
          aria-label="Jump"
          title="Jump (Space)"
          className="touch-control-button touch-control-jump"
        >
          <ArrowUp />
        </button>
      </div>
    </div>
  );
};
