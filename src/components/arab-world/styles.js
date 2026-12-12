import styled from "styled-components";

export const Popup = styled.div`
  position: absolute;
  z-index: 20;
  width: 220px;
  padding: 15px;
  background: #fff;
  border: 1px solid #e5eae8;
  border-radius: 8px;
  box-shadow: 0 5px 18px rgba(0, 0, 0, 0.09);

  pointer-events: auto;
`;

export const Title = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #30433d;
  margin-bottom: 12px;
`;

export const InfoList = styled.div`
  display: grid;
  gap: 10px;
`;

export const InfoRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 10px;
  font-size: 12px;

  span:first-child {
    color: #82908a;
  }

  span:last-child {
    color: #344a43;
    font-weight: 500;
    text-align: right;
  }
`;

export const ShareButton = styled.button`
  width: 100%;
  margin-top: 15px;
  padding: 9px;
  border: none;
  border-radius: 5px;
  background: #398f83;
  color: white;
  cursor: pointer;
  font-size: 12px;

  &:hover {
    background: #307a70;
  }
`;
