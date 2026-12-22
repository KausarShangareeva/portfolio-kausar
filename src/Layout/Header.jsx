import styled from "styled-components";
import meData from "../data/aboutMe.json";
import { asset } from "../assets/asset";
import DownloadIcon from "../assets/Icon/Contact/Download.svg?react";
import ContactMenu from "./ContactMenu";

const Bar = styled.header`
  position: sticky;
  top: 0;
  z-index: 10;
  height: var(--header);
  padding: 0 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  background: rgba(247, 247, 247, 0.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--line);

  @media (max-width: 900px) {
    padding: 0 16px;
  }
`;

const Brand = styled.a`
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: 600;
  white-space: nowrap;

  img {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    object-fit: cover;
  }

  @media (max-width: 480px) {
    gap: 8px;
    font-size: 14px;
    line-height: 1.2;
    white-space: normal;
  }
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const DownloadCv = styled.a`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: #fff;
  font-size: 15px;
  font-weight: 500;
  white-space: nowrap;
  transition: border-color 0.2s ease;

  &:hover {
    border-color: #999;
  }

  /* Phones have little space, so only the icon is shown */
  @media (max-width: 480px) {
    padding: 9px;

    span {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
    }
  }
`;

export default function Header() {
  return (
    <Bar>
      <Brand href="#/projects">
        <img src={asset(meData.avatar.src)} alt="" />
        {meData.fullname}
      </Brand>
      <Actions>
        <DownloadCv href={asset("/Kausar-Shangareeva-CV.pdf")} download>
          <DownloadIcon width={18} height={18} aria-hidden="true" />
          <span>Download CV</span>
        </DownloadCv>
        <ContactMenu />
      </Actions>
    </Bar>
  );
}
