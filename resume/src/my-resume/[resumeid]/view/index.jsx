import Header from '@/components/custom/Header'
import { Button } from '@/components/ui/button'
import { ResumeInfoContext } from '@/context/ResumeInfoContext'
import ResumePreview from '@/dashboard/resume/components/ResumePreview'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import GlobalApi from "../../../service/GlobalApi"
import { RWebShare } from 'react-web-share'
import { Download, Loader2, Share } from 'lucide-react'
import { toast } from 'sonner'

function ViewResume() {
    const [resumeInfo,setResumeInfo]=useState();
    const {resumeId}=useParams();
    const [downloading, setDownloading] = useState(false);

    useEffect(()=>{
        GetResumeInfo();
    },[])

    const GetResumeInfo=()=>{
        GlobalApi.GetResumeById(resumeId).then(resp=>{
            console.log("Full API response:", resp);
            setResumeInfo(resp.data.data);
        })
    }

    const HandleDownload = () => {
        try {
            setDownloading(true);
            // Set filename for the PDF
            const filename = `${resumeInfo?.firstName || 'Resume'}_${resumeInfo?.lastName || ''}_${new Date().toLocaleDateString().replace(/\//g, '-')}.pdf`;
            
            // Add a small delay to ensure styles are applied
            setTimeout(() => {
                window.print();
                setDownloading(false);
                toast.success('Resume downloaded successfully!');
            }, 500);
        } catch (error) {
            console.error('Error downloading resume:', error);
            toast.error('Failed to download resume. Please try again.');
            setDownloading(false);
        }
    }

    return (
        <ResumeInfoContext.Provider value={{resumeInfo,setResumeInfo}} >
            <div id="no-print">
                <Header/>
                <div className='my-10 mx-10 md:mx-20 lg:mx-36'>
                    <h2 className='text-center text-2xl font-medium'>
                        Congrats! Your Ultimate AI generates Resume is ready!
                    </h2>
                    <p className='text-center text-gray-400'>
                        Now you are ready to download your resume and you can share unique 
                        resume url with your friends and family
                    </p>
                    <div className='flex justify-center gap-4 my-10'>
                        <Button 
                            onClick={HandleDownload}
                            disabled={downloading}
                            className="flex gap-2"
                        >
                            {downloading ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <Download className="h-4 w-4" />
                            )}
                            {downloading ? 'Downloading...' : 'Download Resume'}
                        </Button>
                        
                        <RWebShare
                            data={{
                                text: "Hello Everyone, This is my resume please open url to see it",
                                url: import.meta.env.VITE_BASE_URL+"/my-resume/"+resumeId+"/view",
                                title: resumeInfo?.firstName+" "+resumeInfo?.lastName+" resume",
                            }}
                            onClick={() => toast.success('Resume link copied to clipboard!')}
                        >
                            <Button variant="outline" className="flex gap-2">
                                <Share className="h-4 w-4" />
                                Share Resume
                            </Button>
                        </RWebShare>
                    </div>
                </div>
            </div>
            <div className='my-10 mx-10 md:mx-20 lg:mx-36'>
                <div id="print-area">
                    {resumeInfo
                        ? <ResumePreview/>
                        : <div className="text-center py-10">Loading resume preview...</div>
                    }
                </div>
            </div>
        </ResumeInfoContext.Provider>
    )
}

export default ViewResume