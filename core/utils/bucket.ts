export default class Bucket {
	
	//? Get file url
	static url(fileName?: any, bucket = process.env.NEXT_PUBLIC_S3_BUCKET_NAME) {
		if (!fileName || fileName?.includes('http')) return fileName;
		let base = process.env.NEXT_PUBLIC_S3_DOMAIN;
		if (!base) base = bucket + '.' + process.env.NEXT_PUBLIC_S3_ENDPOINT;
		return `https://${base?.replace('https://', '')}/${encodeURIComponent(fileName)}`;
	}
}