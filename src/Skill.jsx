import React from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

function Skill() {
  return (
    <>
      <Accordion
        defaultExpanded
        sx={{
          background: "transparent",
          boxShadow: "none",
          color: "white",
        }}
      >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1-content"
          id="panel1-header"
        >
          <Typography>Skills</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <ul className="d-flex flex-wrap gap-2 list-unstyled justify-content-center">
            <li className="bg-dark px-3 py-1 rounded">HTML</li>
            <li className="bg-dark px-3 py-1 rounded">CSS</li>
            <li className="bg-dark px-3 py-1 rounded">REACT</li>
            <li className="bg-dark px-3 py-1 rounded">JAVASCRIPT</li>
            <li className="bg-dark px-3 py-1 rounded">BOOTSTRAP</li>
          </ul>
        </AccordionDetails>
      </Accordion>
    </>
  );
}

export default Skill;