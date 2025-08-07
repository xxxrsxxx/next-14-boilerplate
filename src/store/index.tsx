'use client';

import {
  Dispatch,
  ReactNode,
  createContext,
  useContext,
  useReducer,
} from 'react';

// 액션 타입 정의
type Action = { type: 'INCREMENT' | 'DECREMENT' };

// 상태 타입 정의
interface State {
  count: number;
}

// 초기 상태
const initialState: State = {
  count: 0,
};

// 리듀서 함수
const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'INCREMENT':
      return { ...state, count: state.count + 1 };
    case 'DECREMENT':
      return { ...state, count: state.count - 1 };
    default:
      throw Error('Unknown action: ' + action.type);
  }
};

// 컨텍스트 생성
const StoreContext = createContext<{
  state: State;
  dispatch: Dispatch<Action>;
} | null>(null);

// 프로바이더 컴포넌트
export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <StoreContext.Provider value={{ state, dispatch }}>
      {children}
    </StoreContext.Provider>
  );
};

// 커스텀 훅
export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
