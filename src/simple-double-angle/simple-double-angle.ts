import { App, HtmlItem, Link, Model } from '../app'

import pathToFullModel from './01-Full Model/01a-Double Angle.glb'
import pathToShearYieldModel from './02-Shear (angles)/02a-Shear Yield (angles).glb'
import pathToShearRuptureModel from './02-Shear (angles)/02b-Shear Rupture (angle).glb'
import pathToBearingAnglesModel from './03-Shear transfer at bolt holes/03b-Bearing (angles).glb'
import pathToTearoutAnglesModel from './03-Shear transfer at bolt holes/03c-Bearing and tearout (angles).glb'
import pathToBearingWebModel from './03-Shear transfer at bolt holes/03d-Bearing (beam web).glb'
import pathToTearoutWebModel from './03-Shear transfer at bolt holes/03e-Bearing and tearout (beam web).glb'
import pathToBlockShearAnglesModel from './04-Block shear/04a-Block Shear (angles).glb'

import drawingFull from './01-Full Model/01b-drawing.md'
import commentaryFull from './01-Full Model/01c-commentary.md'
import samplePhotos from './01-Full Model/01d-sample-photos.md'
import commentaryShearTransfer from './03-Shear transfer at bolt holes/03f-commentary.md'
import extraStuff from './05-More fun/05a-extra-stuff.md'

const app = new App({
    title: 'Double Angle (All-Bolted)',
    groups: [
        {
            name: 'double-angle all-bolted',
            items: [
                new Model({ name: '3D model', path: pathToFullModel, rotation: 180 }),
                new HtmlItem({ name: '2D structural drawing', content: drawingFull, classes: ['full-width'] }),
                new HtmlItem({ name: 'Commentary', content: commentaryFull }),
                new HtmlItem({ name: 'Sample photos', content: samplePhotos }),
            ]
        },
        {
            name: 'shear (angles)',
            items: [
                new Model({ name: 'Shear yield (angles)', path: pathToShearYieldModel, rotation: 180 }),
                new Model({ name: 'Shear rupture (angles)', path: pathToShearRuptureModel, rotation: 180 }),
            ]
        },
        {
            name: 'shear transfer at bolt holes',
            items: [
                new Model({ name: 'Bearing (angles)', path: pathToBearingAnglesModel, rotation: 180 }),
                new Model({ name: 'Bearing & tearout (angles)', path: pathToTearoutAnglesModel, rotation: 180 }),
                new Model({ name: 'Bearing (beam web)', path: pathToBearingWebModel, rotation: 180 }),
                new Model({ name: 'Bearing & tearout (beam web)', path: pathToTearoutWebModel, rotation: 180 }),
                new HtmlItem({ name: 'Commentary', content: commentaryShearTransfer, linkname: 'Commentary (shear transfer)' }),
            ]
        },
        {
            name: 'block shear',
            items: [
                new Model({ name: 'Block shear (angles)', path: pathToBlockShearAnglesModel, rotation: 180 }),
                // new Model({ name: 'Block shear (beam web)', path: pathToBlockShearWebModel, rotation: 180 }),
            ]
        },
        {
            name: 'more fun',
            items: [
                new HtmlItem({ name: 'Extra stuff', content: extraStuff }),
                // new HtmlItem({ name: 'See it on the steel sculpture', content: '<span style="color: red">(coming later)</span>' }),
            ]
        }
    ],
    contributors: [
        'Taylor Brown',
        'Kristi Sattler',
        'Peter Talley',
    ],
})

Model.viewer.edgeThresholdAngle = 60
