"use-client";

import { useContext, useEffect } from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";
import { AppContext } from "../../App";

// COMPONENTS
import { BoxLabel, IconsPanel, InfoTextPanel, ProjectCard, ViewPage } from "../style/index";
import { MongodbIcon, FirebaseIcon, GithubIcon, ReactIcon, TypescriptIcon, ZustandIcon, OpenAiIcon, JestIcon } from "../../assets/icons.jsx";

// STYLING
let icon_styling = 'flex w-12 max-w-12 h-12 max-h-12 '

const icons_1 = [
    { id: 'typescript', name: 'TYPESCRIPT', component: <TypescriptIcon className={icon_styling}/> },
    { id: 'react', name: 'REACT', component: <ReactIcon className={icon_styling}/> },
];

// zustand, indexedDB, mongodb, openAI
const icons_2 = [
    { id: 'zustand', name: 'ZUSTAND', component: <ZustandIcon className={icon_styling}/> },
    { id: 'indexedDB', name: 'INDEXEDDB', component: <FirebaseIcon className={icon_styling}/> },
    { id: 'mongoDB', name: 'MONGODB', component: <MongodbIcon className={icon_styling}/> },
    { id: 'openAI', name: 'OPENAI', component: <OpenAiIcon className={icon_styling}/> },
    { id: 'jest', name: 'JEST TDD', component: <JestIcon className={icon_styling}/> },
    { id: 'spacer' },
    { id: 'github', name: 'GITHUB REPO', component: 
        <a 
            target='_blank'
            rel='noopener noreferrer'
            href={'https://github.com/gmharper/invo-fe'} className=''>
            <GithubIcon className={icon_styling}/>
        </a> 
    }
]

function InvoFront ({ flipped=false }) {
    const { playAnimations } = useContext(AppContext)

    useEffect(() => {
        let br_vid = document.getElementById("br_vid")

        playAnimations ? br_vid.play() : br_vid.pause()
    }, [playAnimations])

    return (
        <ProjectCard
        face={'front'} 
        children={
            <div className='w-full h-full'>
                {/* <video id={"br_vid"} src={br_video} className='scale-180 h-100' autoPlay={playAnimations} loop={true} muted={true} controls={false} /> */}
                <div className='z-20 absolute bottom-5 right-5'>
                    <BoxLabel colour='bg-lime-300 saturate-400 ' text_colour='text-black ' text={'INVO'} />
                </div>
            </div> 
        } />
    )
}

const back_text = 'An offline-first data management site, utilising zustand for state management and indexedDB for persistence across sessions. Featuring a customisable dashboard, built-in nodegraph editor, and openAI chat nodes/API calls for manipulating data.';

function InvoBack ({ flipped=false }) {
    return (
        <ProjectCard
        face={'back'} 
        children={
            <div className='flex flex-row w-full h-full p-4'>
                <div className='flex flex-col gap-2'>
                    <InfoTextPanel text={back_text} styling={'flex '} hasBeenFlipped={flipped}/>

                    <ViewPage type='anchor' to={"https://invo-kce8.onrender.com/"} text='VIEW SITE'/>
                </div>

                <div className='flex-1'/>

                <IconsPanel icons_1={icons_1} icons_2={icons_2} />

                <div className='z-20 absolute bottom-5 left-5'>
                    <BoxLabel colour='bg-lime-300 saturate-400 ' text_colour='text-black ' text={'INVO'} />
                </div>
            </div> 
        } />
    )
};

export { InvoFront, InvoBack };