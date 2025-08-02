import VideoPost  from "../../components/videopost";

export default function Home() {
  return (
    <main className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="w-full max-w-md">
        <VideoPost
          videoUrl="https://www.youtube.com/embed/4Eyc9vMuWJg"
          username="devemco"
          caption="High-octane thrills in Extraction! 🚁💥 Join the mission as bullets fly and heroes rise. #Extraction #ActionMovieVibes"
          textColor="text-gray-800"
          initialLikes={57}
          initialComments={18}
          initialShares={9}
        />
      </div>
    </main>
  );
}
