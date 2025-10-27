/*
* File: researchController.js
* Author: Kovács Szilvia
* Copyright: 2025, Kovács Szilvia
* Group: Szoft II/E
* Date: 2025-10-27
* Github: SylviaKovacs
* Licenc: MIT
*/

const ResearchController = {
    index: (req, res)=>{
        res.json({
            name: "Kovács Szilvia, II-E, 2025-10-23",
            success: true,
            crud: "read",
            endpoint: "/api/research"
        })
    },
    store: (req, res)=>{
        res.json({
            name: "Kovács Szilvia, II-E, 2025-10-23",
            success: true,
            crud: "create",
            endpoint: "/api/research"
        })
    },
    update: (req, res)=>{
        res.json({
            name: "Kovács Szilvia, II-E, 2025-10-23",
            success: true,
            crud: "update",
            endpoint: "/api/research"
        })
    },
    destroy: (req, res)=>{
        res.json({
            name: "Kovács Szilvia, II-E, 2025-10-23",
            success: true,
            crud: "delete",
            endpoint: "/api/research"
        })
    },
}

export default ResearchController