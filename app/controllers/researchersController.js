/*
* File: researchersController.js
* Author: Kovács Szilvia
* Copyright: 2025, Kovács Szilvia
* Group: Szoft II/E
* Date: 2025-10-27
* Github: SylviaKovacs
* Licenc: MIT
*/

const ResearchersController = {
    index: (req, res)=>{
        res.json({
            name: "Kovács Szilvia, II-E, 2025-10-23",
            success: true,
            crud: "read",
            endpoint: "/api/researchers"
        })
    },
    store: (req, res)=>{
        res.json({
            name: "Kovács Szilvia, II-E, 2025-10-23",
            success: true,
            crud: "create",
            endpoint: "/api/researchers"
        })
    },
    update: (req, res)=>{
        res.json({
            name: "Kovács Szilvia, II-E, 2025-10-23",
            success: true,
            crud: "update",
            endpoint: "/api/researchers"
        })
    },
    destroy: (req, res)=>{
        res.json({
            name: "Kovács Szilvia, II-E, 2025-10-23",
            success: true,
            crud: "delete",
            endpoint: "/api/researchers"
        })
    },
}

export default ResearchersController