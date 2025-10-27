/*
* File: api.js
* Author: Kovács Szilvia
* Copyright: 2025, Kovács Szilvia
* Group: Szoft II/E
* Date: 2025-10-27
* Github: SylviaKovacs
* Licenc: MIT
*/

import Router from 'express'
import ResearchController from '../controllers/researchController.js'
import ResearchersController from '../controllers/researchersController.js'

const router = Router()

router.get('/research', ResearchController.index)
router.post('/research', ResearchController.store)
router.put('/research', ResearchController.update)
router.delete('/research', ResearchController.destroy)

router.get('/researches', ResearchersController.index)
router.post('/researches', ResearchersController.store)
router.put('/researches', ResearchersController.update)
router.delete('/researches', ResearchersController.destroy)

export default router