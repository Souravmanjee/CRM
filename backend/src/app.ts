import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { errorHandler } from './middleware/error.middleware';

import authRoutes from './routes/auth.routes';
import businessRoutes from './routes/business.routes';
import staffRoutes from './routes/staff.routes';
import dashboardRoutes from './modules/dashboard/dashboard.routes';
import workRoutes from './routes/work.routes';
import vehicleRoutes from './routes/vehicle.routes';
import labourRoutes from './routes/labour.routes';
import rationRoutes from './routes/ration.routes';
import extraRoutes from './routes/extra.routes';
import cashRegisterRoutes from './routes/cashRegister.routes';

export class App {
    public app: Application;

    constructor() {
        this.app = express();
        this.initializeMiddlewares();
        this.initializeRoutes();
        this.initializeErrorHandling();
    }

    private initializeMiddlewares() {
        this.app.use(cors());
        this.app.use(helmet({
            contentSecurityPolicy: false,
            crossOriginResourcePolicy: false,
        }));
        this.app.use(morgan('dev'));
        this.app.use(express.json());
        this.app.use(express.urlencoded({ extended: true }));
    }

    private initializeRoutes() {
        this.app.get('/health', (req: Request, res: Response) => {
            res.status(200).json({ status: 'ok', message: 'API is running' });
        });

        this.app.use('/api/auth', authRoutes);
        this.app.use('/api/businesses', businessRoutes);
        this.app.use('/api/staff', staffRoutes);
        this.app.use('/api/dashboard', dashboardRoutes);
        this.app.use('/api/work', workRoutes);
        this.app.use('/api/vehicles', vehicleRoutes);
        this.app.use('/api/labour', labourRoutes);
        this.app.use('/api/ration', rationRoutes);
        this.app.use('/api/extra', extraRoutes);
        this.app.use('/api/cash-register', cashRegisterRoutes);
    }

    private initializeErrorHandling() {
        this.app.use(errorHandler);
    }
}

const appInstance = new App();
export default appInstance.app;
