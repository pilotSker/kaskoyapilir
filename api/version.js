module.exports=function(req,res){
 res.setHeader('Cache-Control','no-cache, no-store, max-age=0, must-revalidate');
 res.setHeader('Vercel-CDN-Cache-Control','no-store');
 const {VERCEL_DEPLOYMENT_ID,VERCEL_URL,VERCEL_GIT_COMMIT_SHA}=process.env;
 const version=VERCEL_DEPLOYMENT_ID||VERCEL_GIT_COMMIT_SHA||VERCEL_URL;
 if(!version)return res.status(503).json({error:"version_unavailable"});
 res.status(200).json({version})
};
