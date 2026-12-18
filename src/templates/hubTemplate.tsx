import Header from "@/components/Header/Header";
import { Main } from "@/app/globalStyles";
import Footer from "@/components/Footer/Footer";
import React, { ReactNode } from "react";

const HubTemplate = ({
  children,
  backThumb = false,
  compact = false,
}: {
  children: ReactNode;
  backThumb?: boolean;
  compact?: boolean;
}) => {
  return (
    <>
      <Header compact={compact} />
      <Main id="root" $backThumb={backThumb.toString()}>
        {children}
      </Main>
      <Footer compact={compact} />
    </>
  );
};

export default HubTemplate;
