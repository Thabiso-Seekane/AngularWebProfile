export class Tag {
    static readonly ANGULAR = new Tag('Angular', 'red');
    static readonly JAVA = new Tag('Java', 'orange');
    static readonly PYTHON = new Tag('python', 'purple');
    static readonly CSHARP = new Tag('C#', 'blue');
    static readonly TYPESCRIPT = new Tag('TypeScript', 'green');
    static readonly NODEJS = new Tag('NodeJs', 'pink');
    static readonly REACT = new Tag('React', 'brown');
    /**static readonly ANGULAR = new Tag('Angular', 'red'); **/

    private constructor( private readonly key: string, public readonly color: string){

    }
    toString(){
        return this.key
    }
}