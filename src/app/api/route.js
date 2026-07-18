export const feedback =[
    {
        id:1,
        message:"khavar onek moja"
    },
    {
        id:2,
        message:"khavar onek kharap"
    },
]

export async function GET(request) {
    return Response.json({
        status:200,
        message:"yes connected"
    })
}