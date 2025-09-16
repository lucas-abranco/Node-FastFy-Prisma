export default async function booksRouts(app) {
    
    const bookBodySchema = {
        type : ' object',
        required : ['title' , 'author'],
        properties : {
            title : {type: 'string' , minLength: 1},
            author : {type: 'string' , minLength: 1}
        }
    };

    const idParamSchema = {
        type : 'object',
        requeired : ['id'],
        properties: {
            id : {type : 'string' , pattern: '^[0-9]+$'}
        }
    };

    //creat 

    app.post('/book', {shema: {body : bookBodySchema}}, async(req, reply)=>{
        const {title, author} = req.body;
        const book = await app.prisma.book.create({data : {title, author}});
        return reply.code(201).send(book);
    });

    app.get('/book', async(req, reply)=> {
        const books = await app.prisma.book.findMany({
            orderBy: {id : 'asc'}
        });
        return reply.send(books);
    })


}