import styled from "styled-components";

export const PageContainer = styled.div`
  /* تثبيت الاتجاه LTR للـ Grid فقط لضمان بقاء الخريطة يساراً والنوافذ يميناً */
  direction: ltr;
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 16px;
  padding: 16px;
  min-height: 100vh;
  box-sizing: border-box;

  @media (max-width: 992px) {
    grid-template-columns: 1fr;
  }
`;

export const MapColumn = styled.div`
  min-height: 540px;
`;

export const SideColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;
