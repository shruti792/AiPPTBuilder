import { Project } from '@/src/generated/prisma/client'
import { containerVariants } from '@/src/lib/constants'
import { motion } from 'framer-motion'
import React from 'react'
import ProjectCard from '../project-card'

type Props = {
  projects: Project[]
}

const Projects = ({ projects }: Props) => {
  return (
    <motion.div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {projects.map((project, id) => (
        <ProjectCard
          key={id}
          projectId={project?.id}
          createdAt={project?.createdAt.toString()}
          title={project?.title}
          isDelete={project?.isDeleted}
          slideData={project?.slides}
          themeName={project.themeName}
        />
      ))}
    </motion.div>
  )
}

export default Projects
