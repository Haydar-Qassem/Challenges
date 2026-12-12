import { InfoList, InfoRow, Popup, ShareButton, Title } from "./styles";

function CountryInfoPopup({ country, position, onShare }) {
  if (!country || !position) return null;

  return (
    <Popup
      style={{
        left: position.x,
        top: position.y,
      }}
    >
      <Title>{country.name}</Title>

      <InfoList>
        <InfoRow>
          <span>Capital</span>
          <span>{country.capital}</span>
        </InfoRow>

        <InfoRow>
          <span>Currency</span>
          <span>{country.currency}</span>
        </InfoRow>

        <InfoRow>
          <span>Population</span>
          <span>{country.population}M</span>
        </InfoRow>

        <InfoRow>
          <span>Area</span>
          <span>{country.area.toLocaleString("en-US")} km²</span>
        </InfoRow>
      </InfoList>

      <ShareButton onClick={() => onShare(country.id)}>
        Share Country
      </ShareButton>
    </Popup>
  );
}

export default CountryInfoPopup;
