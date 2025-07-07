import { ResumeInfoContext } from '@/context/ResumeInfoContext'
import React, { useContext } from 'react'
import PersonalDetailPreview from './preview/PersonalDetailPreview'
import SummeryPreview from './preview/SummeryPreview'
import ExperiencePreview from './preview/ExperiencePreview'
import EducationalPreview from './preview/EducationalPreview'
import SkillsPreview from './preview/SkillsPreview'
import { Button } from '@/components/ui/button'
import GlobalApi from '../../../service/GlobalApi'

function ResumePreview() {

  const {resumeInfo,setResumeInfo}=useContext(ResumeInfoContext)

  const handleSave = () => {
    GlobalApi.UpdateResumeDetail(resumeInfo?.resumeid, { data: resumeInfo })
      .then(() => alert('Resume saved!'))
      .catch(() => alert('Failed to save resume!'));
  };

  return (
    <div className='shadow-lg h-full p-14 border-t-[20px]'
    style={{
        borderColor:resumeInfo?.themeColor
    }}>
        {/* Personal Detail  */}
            <PersonalDetailPreview resumeInfo={resumeInfo} />
        {/* Summery  */}
            <SummeryPreview resumeInfo={resumeInfo} />
        {/* Professional Experience  */}
           {resumeInfo?.Experience?.length>0&& <ExperiencePreview resumeInfo={resumeInfo} />}
        {/* Educational  */}
        {resumeInfo?.education?.length>0&&   <EducationalPreview resumeInfo={resumeInfo} />}
        {/* Skilss  */}
        {resumeInfo?.skills?.length>0&&    <SkillsPreview resumeInfo={resumeInfo}/>}
        <Button className="mt-6 w-full" onClick={handleSave}>Save Resume</Button>
    </div>
  )
}

export default ResumePreview
