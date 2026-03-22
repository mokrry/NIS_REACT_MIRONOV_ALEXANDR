import styled from 'styled-components';

export const ActionButton = styled.button<{ $variant?: 'primary' | 'danger' }>`
  padding: 8px 12px;
  border-radius: 999px;
  border: none;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  background: ${({ $variant }) =>
    $variant === 'danger' ? '#ff5252' : '#3f51b5'};
  color: white;
  transition: transform 0.1s ease, box-shadow 0.1s ease;
  box-shadow: 0 0 0 rgba(0, 0, 0, 0.4);

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.4);
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
    box-shadow: none;
  }
`;
